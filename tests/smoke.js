const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({...devices['iPhone 13'],defaultBrowserType:undefined})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const S=process.argv[2]||require('os').tmpdir();
// fake Claude: exercises streaming search + merge
await p.addInitScript(()=>{const f=async(q,o)=>{const t=q.includes('"offer"')?'{"name":"Hilton Kota Kinabalu","offer":"Long stay 20% off","stayFrom":"2027-02-01","stayTo":"2027-04-30","url":"https://x.com/a","src":"Hilton"}':'{"name":"Test <b>Inn</b>","type":"Budget","area":"Centre","prices":[{"site":"Agoda","low":9,"url":"https://x.com/b"}],"reviews":[{"site":"Agoda","score":8,"out":10,"n":200,"url":"javascript:1"}]}\n{"name":"Hilton Kota Kinabalu Hotel","prices":[{"site":"Agoda","low":61,"url":"https://x.com/c"}]}';o.onText({text:t});return{text:t}};f.limits=async()=>({webSearch:true});window.claude={use:async n=>n==='sample'?f:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(600);await p.screenshot({path:S+'/1.png'});
const names=()=>p.$$eval('#list h3',h=>h.map(x=>x.textContent)),T=i=>p.textContent(i);
console.log('value',(await p.$$eval('#list article',a=>a.map(x=>x.querySelector('h3').textContent+' '+x.querySelector('.fare').textContent.trim().replace(/\s+/g,' ')+' '+(x.querySelector('.score')?.textContent)))).join('\n'));
await p.fill('#q','meridien');console.log(await names());await p.fill('#q','');
await p.fill('#lo','40');await p.fill('#hi','80');await p.selectOption('#mr','8.5');console.log('40-80, 8.5+',await names());
await p.selectOption('#cur','MYR');console.log('RM same',(await names()).length,await p.inputValue('#lo'));await p.selectOption('#cur','GBP');
await p.fill('#lo','');await p.fill('#hi','');await p.selectOption('#mr','0');
await p.click('#list article:first-child [data-fav]');await p.click('#list article:nth-child(3) [data-fav]');await p.click('#list article:first-child summary');await p.locator('#list article').first().scrollIntoViewIfNeeded();await p.screenshot({path:S+'/2.png'});
await p.click('[data-go]');await p.waitForTimeout(1200);console.log(await T('#prog'),(await names()).length,await p.$$eval('#list h3',h=>h.map(x=>x.innerHTML).filter(x=>/Test/.test(x))));
await p.click('nav a[href="#offers"]');await p.waitForTimeout(200);await p.screenshot({path:S+'/3.png'});console.log((await T('#offs')).slice(0,900));
await p.click('nav a[href="#plan"]');await p.click('#short [data-st=yes]');await p.fill('#short input','412');await p.locator('#short input').first().blur();await p.waitForTimeout(400);await p.click('#save');await p.waitForTimeout(100);console.log(await T('#sum'),'|',await T('#plans'));await p.evaluate(()=>scrollTo(0,330));await p.screenshot({path:S+'/4.png'});
await p.reload();await p.waitForTimeout(500);console.log('kept',await T('#sum'));
await p.fill('#din','2027-05-01');await p.dispatchEvent('#din','change');console.log(await p.inputValue('#dout'));
await p.selectOption('#city','Penang');await p.click('nav a[href="#compare"]');console.log(await T('#pick'),await p.getAttribute('#list a','href'));
for(const w of[360,720]){await p.setViewportSize({width:w,height:800});console.log(w,await p.evaluate(()=>document.documentElement.scrollWidth))}
await p.selectOption('#city','Kota Kinabalu');await p.emulateMedia({colorScheme:'dark'});await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:S+'/5.png'});
console.log('errors',er);await b.close()})()
