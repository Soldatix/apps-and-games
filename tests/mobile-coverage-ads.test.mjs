import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const source=read("mobile-coverage/adsterra-banner-loader.js");
const html=read("mobile-coverage/index.html");
const css=read("mobile-coverage/styles.css");
const DAY=86400000;
const makeChoice=(advertising,timestamp=Date.now(),extra={})=>JSON.stringify({
  version:1,partnerRevision:"adsterra-2026-11",analytics:false,advertising,timestamp,...extra
});
const media=(query,width)=>{
  const min=query.match(/min-width:\s*(\d+)px/);
  const max=query.match(/max-width:\s*(\d+)px/);
  return (!min||width>=Number(min[1]))&&(!max||width<=Number(max[1]));
};
function simulate(unit,width,local=null,shared=null,readyState="loading"){
  const writes=[];
  const area={id:"ad-area",hidden:true};
  const slot={hidden:true,parentElement:area,insertBefore(el){this.label=el}};
  const current={parentElement:slot,dataset:{unit}};
  const doc={
    currentScript:current,readyState,
    cookie:shared?"ag_privacy_choices_v1="+encodeURIComponent(shared):"",
    createElement:tag=>({tagName:tag,className:"",textContent:""}),
    write:content=>writes.push(content)
  };
  const localStorage={getItem:key=>{
    if(key==="appsGamesPrivacyConsentV1")return local;
    if(key==="appsGamesLanguage")return "hr";
    return null;
  }};
  runInNewContext(source,{document:doc,localStorage,matchMedia:q=>({matches:media(q,width)}),navigator:{language:"en-GB"},Date,Number,JSON});
  return {writes,area,slot};
}
const activeAt=(width,choice=makeChoice(true))=>
  ["desktop","mobile"].map(unit=>simulate(unit,width,choice));

test("approved temporary pause: both responsive placements stay hidden even with matching consent",()=>{
  for(const width of [319,320,375,768,799,800,1024,1440])for(const unit of ["desktop","mobile"]){
    const grant=makeChoice(true),x=simulate(unit,width,grant,grant);
    assert.equal(x.writes.length,0);assert.equal(x.area.hidden,true);assert.equal(x.slot.hidden,true);
  }
});

test("deny, missing, expired, malformed, future and wrong-provider consent never load ads",()=>{
  const cases=[
    null,makeChoice(false),makeChoice(true,Date.now()-181*DAY),
    "invalid",makeChoice(true,Date.now()+DAY),
    makeChoice(true,Date.now(),{partnerRevision:"other-provider"}),
    makeChoice(true,Date.now(),{version:2})
  ];
  for(const width of [320,375,768,799,800,1024,1440])for(const local of cases){
    for(const unit of ["desktop","mobile"]){
      const x=simulate(unit,width,local);
      assert.equal(x.writes.length,0,"no ad on "+width+" with "+local);
      assert.equal(x.area.hidden,true);
    }
  }
  assert.equal(simulate("desktop",1024,makeChoice(true),null,"complete").writes.length,0);
});

test("Coverage pause ignores both shared grants and stale local choices",()=>{
  const old=Date.now()-3*DAY,latest=Date.now()-DAY;
  assert.equal(simulate("desktop",1280,makeChoice(true,old),makeChoice(false,latest)).writes.length,0);
  assert.equal(simulate("desktop",1280,makeChoice(false,old),makeChoice(true,latest)).writes.length,0);
  assert.equal(simulate("mobile",375,null,makeChoice(true)).writes.length,0);
  assert.equal(simulate("mobile",375,makeChoice(true,old),makeChoice(false,latest)).writes.length,0);
});

test("Adsterra tags are not in unconsented HTML and consented units do not overlap nPerf",()=>{
  assert.doesNotMatch(html,/https:\/\/bauval\.org\/22\//);
  assert.equal((html.match(/src="\.\/adsterra-banner-loader\.js\?v=phase156-consent"/g)||[]).length,2);
  assert.match(html,/id="ad-area"[^>]*hidden/);
  assert.match(html,/id="ad-desktop-slot"[^>]*hidden/);
  assert.match(html,/id="ad-mobile-slot"[^>]*hidden/);
  assert.ok(html.indexOf('id="ad-area"')<html.indexOf('id="nperf-map"'));
  assert.match(css,/@media\(max-width:799px\)/);
  assert.match(css,/@media\(max-width:319px\)/);
  assert.doesNotMatch(source,/setInterval|setTimeout|location\.reload|new Worker|createElement\("iframe"\)/);
});
