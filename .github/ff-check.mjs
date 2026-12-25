import http from 'node:http';import {readFileSync,writeFileSync,existsSync,statSync} from 'node:fs';import {spawn} from 'node:child_process';
const D=process.cwd()+'/demo/dist';
const srv=http.createServer((q,r)=>{let f=D+decodeURI(q.url.split('?')[0]);if(existsSync(f)&&statSync(f).isDirectory())f+='/index.html';if(!existsSync(f))f=D+'/index.html';const e=f.split('.').pop();r.setHeader('content-type',{js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml'}[e]||'application/octet-stream');r.end(readFileSync(f))}).listen(0);
const base='http://127.0.0.1:'+srv.address().port;
const env={...process.env,NO_PROXY:'127.0.0.1,localhost',no_proxy:'127.0.0.1,localhost',WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS:'1',WEBKIT_DISABLE_COMPOSITING_MODE:'1',LIBGL_ALWAYS_SOFTWARE:'1'};
const drv=spawn('geckodriver',['--port','4455'],{stdio:'inherit',detached:true});
const W='http://127.0.0.1:4455';const rq=(m,u,b)=>new Promise((ok,no)=>{const r=http.request(W+u,{method:m,headers:{'content-type':'application/json'}},s=>{let d='';s.on('data',c=>d+=c);s.on('end',()=>{const v=JSON.parse(d||'{}').value;v?.error?no(new Error(v.error+': '+v.message)):ok(v)})});r.on('error',no);r.end(b?JSON.stringify(b):undefined)});
import('node:fs').then(f=>f.mkdirSync('ff-out',{recursive:true}));const sl=t=>new Promise(r=>setTimeout(r,t));
try{for(let i=0;i<30;i++){try{await rq('GET','/status');break}catch{await sl(300)}}
const s=await rq('POST','/session',{capabilities:{alwaysMatch:{browserName:'firefox','moz:firefoxOptions':{args:['-headless']}}}});
console.log(s.capabilities.browserName,s.capabilities.browserVersion);const S='/session/'+s.sessionId;
const js=(f,...args)=>rq('POST',S+'/execute/sync',{script:`return (${f}).apply(null,arguments)`,args});
const shot=async n=>{const el=await rq('POST',S+'/element',{using:'css selector',value:'.example-demo'});console.log('IMG '+n+' '+await rq('GET',S+'/element/'+Object.values(el)[0]+'/screenshot'))};
const click=async(x,y)=>{await rq('POST',S+'/actions',{actions:[{type:'pointer',id:'m',parameters:{pointerType:'mouse'},actions:[{type:'pointerMove',x:Math.round(x),y:Math.round(y),duration:0},{type:'pointerDown',button:0},{type:'pointerUp',button:0}]}]})};
const keys=k=>rq('POST',S+'/actions',{actions:[{type:'key',id:'k',actions:[...k].flatMap(v=>[{type:'keyDown',value:v},{type:'keyUp',value:v}])}]});
await rq('POST',S+'/url',{url:base+'/docs/rating'});await sl(1500);
for(const dir of ['ltr','rtl']){await js("d=>{document.querySelector('.example-demo').dir=d}",dir);await sl(200);
 for(const n of [0,2]){const q=`()=>{const r=document.querySelectorAll('.example-demo [k=rating]')[${n}].getBoundingClientRect();return [r.x,r.y,r.width,r.height]}`;let [x,y,w,h]=await js(q);{const st=h;x+=(w-5*st)/2;w=5*st}const out=[];
 for(let i=1;i<=5;i++)for(const f of [.2,.8]){const o=(i-1+f)*w/5;await click(dir==='ltr'?x+o:x+w-o,y+h/2);out.push(i+'→'+await js(`()=>document.querySelectorAll('.example-demo [k=rating]')[${n}].value`))}
 console.log(dir,n,w,h,out.join(' '));}
 const [x,y,w,h]=await js("()=>{const r=document.querySelectorAll('.example-demo [k=rating]')[0].getBoundingClientRect();return [r.x,r.y,r.width,r.height]}");await click(dir==='ltr'?x+w*.5:x+w*.5,y+h/2);await js("()=>{const b=document.createElement('button');document.querySelector('.example-demo').prepend(b);b.focus()}");await keys('\uE004\uE014');await sl(150);console.log('ring',await js("()=>[document.activeElement.getAttribute('k'),document.activeElement.matches(':focus-visible'),getComputedStyle(document.activeElement).outlineWidth].join()"),'ArrowRight',await js("()=>document.querySelector('.example-demo [k=rating]').value"));await shot(dir);}
await rq('POST',S+'/url',{url:base+'/docs/tags-input'});await sl(1500);
console.log('demo',await js("()=>document.querySelectorAll('.example-demo [k=tags-input]').length"));
await js("()=>document.querySelector('.example-demo input:not([type=checkbox])').focus()");await keys('abc\uE006');await sl(200);await shot('tags0');
const names="()=>[[...document.querySelector('.example-demo [k=tags-input]').querySelectorAll('[type=checkbox]')].map(e=>e.value),document.activeElement.value]";
console.log('add',JSON.stringify(await js(names)));await keys('\uE003');await sl(100);console.log('bksp1',JSON.stringify(await js(names)));await shot('tags');await keys('\uE003');await sl(200);console.log('bksp2',JSON.stringify(await js(names)));
await rq('DELETE',S);}catch(e){console.log('ERR',e)}finally{process.kill(-drv.pid);srv.close();setTimeout(()=>process.exit(),300)}
