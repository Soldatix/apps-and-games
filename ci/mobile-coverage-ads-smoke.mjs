import assert from "node:assert/strict";
import { chromium } from "playwright";
import {fileURLToPath} from "node:url";

const browser=await chromium.launch({headless:true});
const root="http://127.0.0.1:4173/mobile-coverage/";
const local=(path)=>fileURLToPath(new URL("../"+path,import.meta.url));
const noAdRecord=null;
const yesAdRecord=JSON.stringify({
  version:1,partnerRevision:"adsterra-2026-11",
  analytics:false,advertising:true,timestamp:Date.now()
});
const rejectedRecord=JSON.stringify({
  version:1,partnerRevision:"adsterra-2026-11",
  analytics:false,advertising:false,timestamp:Date.now()
});

async function visit(width,choice){
  const context=await browser.newContext({viewport:{width,height:860}});
  let vendorRequests=0,mapRequests=0,firstPartyLoader=0,privacyRequests=0;
  if(choice){
    await context.addInitScript(({value})=>{
      try {
        if(location.hostname==="127.0.0.1"){
          localStorage.setItem("appsGamesPrivacyConsentV1",value);
          localStorage.setItem("appsGamesLanguage","hr");
        }
      } catch (_){}
    },{value:choice});
  }
  await context.route("**/*",route=>new URL(route.request().url()).origin==="http://127.0.0.1:4173"?route.continue():route.abort());
  await context.route(/ws\.nperf\.com\/partner\/js-map/,route=>{
    mapRequests++;
    return route.fulfill({status:200,contentType:"application/javascript",body: "const frame=document.createElement(\"iframe\");frame.id=\"mock-nperf-map\";frame.width=\"560\";frame.height=\"385\";document.currentScript.insertAdjacentElement(\"afterend\",frame);"});
  });
  await context.route(/https:\/\/bauval\.org\/22\//,route=>{
    vendorRequests++;
    return route.fulfill({status:200,contentType:"application/javascript",body:
      'const el=document.createElement("iframe");el.id="mock-ad-banner";el.width=String(window.atOptions?.width||0);el.height=String(window.atOptions?.height||0);document.currentScript.parentElement.append(el);'});
  });
  await context.route("https://appsandgames.org/privacy-choice.js?v=phase156-consent",route=>{privacyRequests++;return route.fulfill({path:local("privacy-choice.js"),contentType:"application/javascript"})});
  await context.route("https://appsandgames.org/privacy-choice.css",route=>route.fulfill({path:local("privacy-choice.css"),contentType:"text/css"}));
  await context.route("https://appsandgames.org/assets/js/ag-language-menu.js?v=donate-fr-phase81",route=>route.fulfill({path:local("assets/js/ag-language-menu.js"),contentType:"application/javascript"}));
  await context.route(/127\.0\.0\.1:4173\/mobile-coverage\/adsterra-banner-loader\.js/,route=>{firstPartyLoader++;return route.continue()});
  const page=await context.newPage();
  const errors=[];page.on("pageerror",err=>errors.push(err.message));
  await page.goto(root,{waitUntil:"domcontentloaded"});
  await page.locator("#mock-nperf-map").waitFor();
  await page.locator("#ag-privacy-choices").waitFor();
  await page.waitForLoadState("load");
  const result=await page.evaluate(()=>{
    const area=document.getElementById("ad-area");
    const frame=document.getElementById("mock-ad-banner");
    const mapShell=document.querySelector(".map-shell");
    const box=el=>{const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width}};
    return {
      areaHidden:area.hidden,
      adCount:area.querySelectorAll("iframe").length,
      frameWidth:frame?Number(frame.width):null,
      frameHeight:frame?Number(frame.height):null,
      slotDesktopHidden:document.getElementById("ad-desktop-slot").hidden,
      slotMobileHidden:document.getElementById("ad-mobile-slot").hidden,
      areaBox:box(area),
      mapBox:box(mapShell),
      docWidth:document.documentElement.scrollWidth,
      adLabels:area.querySelectorAll(".ag-ad-label").length
    };
  });
  await context.close();
  return {width,choice:choice===yesAdRecord?"allow":choice===rejectedRecord?"reject":"none",vendorRequests,mapRequests,firstPartyLoader,privacyRequests,result,errors};
}

try{
  for(const [choice,widths] of [[noAdRecord,[375,768,800,1280]],[yesAdRecord,[320,375,768,799,800,1280]],[rejectedRecord,[375,1280]]]){
    for(const width of widths){
      const x=await visit(width,choice);
      assert.equal(x.mapRequests,1,"nPerf fixture loads "+width);
      assert.equal(x.privacyRequests,1,"versioned privacy script intercepted "+width);
      assert.equal(x.vendorRequests,0,"Coverage pause: zero ad requests "+width);
      assert.equal(x.result.adCount,0,"zero ad frames");
      assert.equal(x.result.areaHidden,true);
      assert.equal(x.result.slotDesktopHidden,true);
      assert.equal(x.result.slotMobileHidden,true);
      assert.equal(x.result.adLabels,0);
      assert.ok(x.firstPartyLoader>=1 && x.firstPartyLoader<=2,"first-party loader reached");
      assert.ok(x.result.mapBox.width>0,"map remains visible");
      assert.deepEqual(x.errors,[],"client errors at "+width);
      console.log("PASS: "+x.choice+" "+width+"px — zero ads/frames, map intact, versioned privacy script");
    }
  }
  console.log("PASS: Mobile Coverage temporary pause, 12 responsive consent cases, map intact");
} finally {await browser.close();}
