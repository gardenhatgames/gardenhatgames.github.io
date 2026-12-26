/* Talking to the mailbox (a Google Apps Script). Plain text on purpose: anything else makes the browser ask Google
   for permission first, which Google doesn't answer. A try that got lost can be repeated safely: every answer has its own number. */
window.formsMail=async(what,{tries=4,wait=40000,say}={})=>{
 const url=window.FORMS_BOX;if(!url)return{ok:false,why:'nobox'};let last={ok:false,why:'net'};
 for(let i=0;i<tries;i++){
  if(i){say?.(i);await new Promise(r=>setTimeout(r,[0,1200,3500,8000][i]*(.7+Math.random()*.6)))}
  const c=new AbortController,t=setTimeout(()=>c.abort(),wait);
  try{const r=await fetch(what.get?url+'?f='+encodeURIComponent(what.get):url,what.get?{signal:c.signal}:{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(what),signal:c.signal});
   const d=JSON.parse(await r.text());if(d.ok||d.why!='busy')return d;last=d}
  catch{last={ok:false,why:navigator.onLine===false?'offline':'net'}}
  finally{clearTimeout(t)}}
 return last};
