import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const langs=["en","hr","de","it","es","fr"], host="https://appsandgames.org", app=host+"/template-studio/", info="https://template-studio.appsandgames.org/";
const slug="template-studio-versions", route=l=>"/how-to-tips/"+(l==="en"?"":l+"/")+slug+"/", home=l=>"/how-to-tips/"+(l==="en"?"":l+"/");
const html=read("index.html"),script=read("script.js"),share=read("assets/js/ag-phone-share.js"),redirects=read("_redirects"),sitemap=read("sitemap.xml");
const schema=x=>JSON.parse(x.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
test("one static studio card and canonical local QR share",()=>{
 const card=[...html.matchAll(/<article class="app-card" data-static-catalog>([\s\S]*?)<\/article>/g)].filter(m=>m[1].includes("<h3>Template Studio</h3>"));
 assert.equal(card.length,1);const c=card[0][1];
 assert.ok(c.includes('data-ag-phone-url="'+app+'"'));assert.ok(c.includes('class="ag-phone-link" href="'+app+'"'));assert.ok(c.includes('href="/template-studio-info-link/en"'));assert.ok(c.includes('href="/template-studio/"'));
 const qr=c.match(/<svg[^>]+viewBox="0 0 37 37"[\s\S]*?<\/svg>/)[0],d=qr.match(/<path d="([^"]+)"/)[1];const points=[...d.matchAll(/M(\d+),(\d+)h1v1h-1z/g)];
 assert.ok(points.length>300);assert.equal(points.map(p=>p[0]).join(""),d);assert.equal(new Set(points.map(p=>p[1]+","+p[2])).size,points.length);assert.ok(points.every(p=>+p[1]>=4&&+p[1]<33&&+p[2]>=4&&+p[2]<33));
 assert.ok(share.includes('"'+app+'": "Template Studio"'));assert.ok(script.includes('"/template-studio-info-link/" + encodeURIComponent(currentLanguage)'));assert.ok(script.includes('agPhoneQrTemplates.get(url)'));
});
for(const l of langs)test("guide "+l+": canonical, SEO, six language links, local CTAs and no active ads",()=>{
 const h=read(route(l).slice(1)+"index.html"),s=schema(h);
 assert.ok(h.includes('<html lang="'+l+'">'));assert.ok(h.includes('<link rel="canonical" href="'+host+route(l)+'">'));assert.equal(s.url,host+route(l));assert.equal(s.inLanguage,l);assert.equal(s["@type"],"Article");
 for(const x of langs){assert.ok(h.includes('hreflang="'+x+'" href="'+host+route(x)+'"'));assert.ok(h.includes('data-url="'+route(x)+'"'))}
 assert.ok(h.includes('href="/template-studio/"'));assert.ok(h.includes('href="/template-studio-info-link/'+l+'"'));assert.ok(h.includes('data-ads-active="false"'));assert.doesNotMatch(h,/bauval\.org|adsterra-banner-loader/);
 assert.ok(sitemap.includes("<loc>"+host+route(l)+"</loc>"));assert.ok(redirects.includes("/template-studio-info-link/"+l+" "+info+"?lang="+l+" 302"));
 assert.equal((h.match(/<li>/g)||[]).length,3);
});
for(const l of langs.slice(0,5))test("hub "+l+": searchable guide and structured data",()=>{
 const h=read(home(l).slice(1)+"index.html"),s=schema(h);
 assert.equal(s.mainEntity.itemListElement.length,14);assert.equal((h.match(/<article class="ht-card"/g)||[]).length,14);
 assert.ok(h.includes('data-category="productivity" data-product="'+slug+'"'));assert.ok(h.includes('value="'+slug+'">Template Studio'));assert.ok(h.includes('href="'+route(l)+'"'));assert.ok(s.mainEntity.itemListElement.some(x=>x.url===host+route(l)));if(l==="en")assert.ok(h.includes('href="'+route("fr")+'"'));
});
test("advertising config remains OFF, Info no ad runtime",()=>{const c=JSON.parse(read("config/ads-config.json"));assert.equal(c.globalEnabled,false);const h=read("template-studio-info/index.html");assert.ok(h.includes('data-ads-active="false" hidden'));assert.doesNotMatch(h,/bauval\.org|ads-runtime\.mjs/);});
