// node tests/smoke.js [screenshot folder]   (needs Playwright with Chromium)
const {chromium,devices}=require('playwright'),A=require('assert'),S=process.argv[2]||require('os').tmpdir();
const U='file://'+require('path').resolve(__dirname,'../index.html');
// stands in for Claude so the refresh buttons and merging can be tested offline
const fake=()=>{const f=async(q,o)=>{const all=q.includes('"city"'),c=t=>all?`"city":"${t}",`:'';window.asked=q;const t=q.includes('"offer"')?`{${c('Cusco')}"name":"Novotel Cusco","offer":"Long stay 20% off","stayFrom":"2027-02-01","stayTo":"2027-04-30","url":"https://x.com/a","src":"Accor"}`:`{${c('Machu Picchu')}"name":"Test <b>Inn</b>","type":"Budget","area":"Centre","prices":[{"site":"Agoda","low":9,"url":"https://x.com/b"}],"reviews":[{"site":"Agoda","score":8,"out":10,"n":200,"url":"javascript:1"}]}\n{${c('Cusco')}"name":"Novotel Cusco Hotel","prices":[{"site":"Agoda","low":61,"url":"https://x.com/c"}]}\n{${c('Tarapoto')}"name":"New Town Lodge","prices":[{"site":"Agoda","low":30,"url":"https://x.com/d"}]}`;o.onText({text:t});return{text:t}};f.limits=async()=>({webSearch:true});window.claude={use:async n=>n==='sample'?f:null}};
(async()=>{const b=await chromium.launch(),er=[];
const open=async(init,arg,hash='')=>{const x=await b.newContext({...devices['iPhone 13'],defaultBrowserType:undefined}),p=await x.newPage();p.on('pageerror',e=>{er.push(e.message);console.log('page error',e.stack.slice(0,300))});await p.addInitScript(fake);if(init)await p.addInitScript(init,arg);await p.goto(U+hash);await p.waitForTimeout(500);return p};
const names=p=>p.$$eval('#list h3',h=>h.map(x=>x.textContent)),T=(p,i)=>p.textContent(i),shot=(p,n)=>p.screenshot({path:S+'/'+n+'.png'});
await Promise.all([
(async()=>{const p=await open();A.equal((await names(p)).length,19);await shot(p,'my');
 await p.fill('#q','meridien');A.deepEqual(await names(p),['Le Méridien Kota Kinabalu']);await p.fill('#q','');
 await p.selectOption('#cc','PE');A.equal(await p.inputValue('#city'),'');console.log(await T(p,'#pick'),'\n',await p.$$eval('#towns button',l=>l.map(x=>x.textContent)));
 const n=(await names(p)).length;console.log('Peru',n,(await p.$$eval('#list article',a=>a.map(x=>x.querySelector('h3').textContent+' | '+x.querySelector('.soft').textContent+' | '+x.querySelector('.fare').textContent.trim().replace(/\s+/g,' ')+' '+x.querySelector('.score').textContent))).join('\n'));
 await shot(p,'pe');await p.click('#towns [data-town=Cusco]');A.equal((await names(p)).length,7);A.equal(await p.inputValue('#city'),'Cusco');
 await p.selectOption('#cur','PEN');await p.evaluate(()=>scrollTo(0,350));await shot(p,'cusco');A.match(await T(p,'#pick'),/S\/\d/);
 await p.selectOption('#cc','JP');A.equal(await p.inputValue('#cur'),'GBP');A.match(await T(p,'#pick'),/No places saved/);A.match(await p.getAttribute('#list a','href'),/ss=Japan&/);await p.evaluate(()=>scrollTo(0,0));await shot(p,'jp');
 await p.selectOption('#city','+');await p.fill('#oc','Yakushima');await p.click('#other button');A.equal(await p.inputValue('#city'),'Yakushima');A.match(await p.getAttribute('#list a','href'),/Yakushima%2C%20Japan/);
 for(const w of[360,720]){await p.setViewportSize({width:w,height:800});A.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w)}})(),
(async()=>{const p=await open(null,null,'#peru');A.equal(await p.inputValue('#cc'),'PE');const n=(await names(p)).length;
 for(const i of['Tierra Viva Cusco Centro','Hotel Pakaritampu'])await p.locator('article',{hasText:i}).first().locator('[data-fav]').click();
 await p.click('[data-go]');await p.waitForTimeout(1200);console.log(await T(p,'#prog'));A.equal((await names(p)).length,n+2);A.ok(await p.$('#towns [data-town=Tarapoto]'));A.ok((await p.$$eval('#city option',o=>o.map(x=>x.textContent))).includes('Aguas Calientes (Machu Picchu) (4)'));A.equal(await p.$('#list h3 b'),null);A.match(await p.evaluate(()=>asked),/Peru/);
 await p.click('nav a[href="#offers"]');A.match(await T(p,'#offs'),/Long stay 20% off/);A.doesNotMatch(await T(p,'#offs'),/Malaysia/);
 await p.click('nav a[href="#plan"]');A.equal(await p.locator('#short article').count(),2);await p.locator('#short input').first().fill('700');await p.locator('#short input').first().blur();await p.waitForTimeout(400);await p.click('#save');console.log(await T(p,'#sum'),'|',await T(p,'#plans'));await p.evaluate(()=>scrollTo(0,300));await shot(p,'plan');
 await p.reload();await p.waitForTimeout(400);A.match(await T(p,'#sum'),/£700 in total/);A.equal(await p.locator('#short article').count(),2);
 await p.selectOption('#cc','MY');A.equal(await p.locator('#short article').count(),0);await p.click('[data-load]');A.equal(await p.inputValue('#cc'),'PE');A.equal(await p.locator('#short article').count(),2)})(),
(async()=>{// data saved by the Malaysia-only version still loads
 const p=await open(()=>{if(localStorage.x)return;localStorage.x=1;const s=(k,v)=>localStorage.setItem('sf-'+k,JSON.stringify(v));s('prefs',{city:'Kota Kinabalu',sort:'price',cur:'MYR'});s('fav',{'Kota Kinabalu':['hotel-capital']});s('draft',{in:'2027-03-08',out:'2027-03-22',ad:2,rm:1});s('chk',{'Kota Kinabalu|hotel-capital|2027-03-08|2027-03-22|2|1':{st:'yes',cost:300}});s('plans',[{id:'p-1',city:'Kota Kinabalu',in:'2027-03-08',out:'2027-03-22',ad:2,rm:1,fav:['hotel-sixty3']}])},null,'#plan');
 A.equal(await p.inputValue('#cur'),'MYR');A.match(await T(p,'#sum'),/Hotel Capital at RM1,597/);await p.click('[data-load]');A.equal(await p.locator('#short article').count(),2)})()]);
console.log('errors',er);A.equal(er.length,0);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
