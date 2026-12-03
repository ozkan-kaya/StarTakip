export function preserveForms(draw){
  const dialogs=[...document.querySelectorAll('dialog[open]')].filter(d=>!d.id.startsWith('pin'));
  const fields=dialogs.flatMap(dialog=>[...dialog.querySelectorAll('input,select,textarea')].map(el=>({el,value:el.value,checked:el.checked,option:el.tagName==='SELECT'?el.selectedOptions[0]?.textContent:null})));
  const positions=dialogs.flatMap(d=>[d,...d.querySelectorAll('.detail-body')]).map(el=>({el,top:el.scrollTop}));
  const active=document.activeElement,x=window.scrollX,y=window.scrollY;
  draw();
  for(const field of fields){const {el}=field;if(!el.isConnected)continue;
    if(el.tagName==='SELECT'&&field.value&&!Array.from(el.options).some(o=>o.value===field.value)){const option=document.createElement('option');option.value=field.value;option.textContent=field.option||field.value;option.disabled=true;el.append(option);}
    el.value=field.value;if(['checkbox','radio'].includes(el.type))el.checked=field.checked;
  }
  positions.forEach(({el,top})=>el.scrollTop=top);window.syncEntrySearch?.();
  if(active?.isConnected&&document.activeElement!==active)active.focus({preventScroll:true});
  window.scrollTo({left:x,top:y,behavior:'instant'});
}
export function installFreshnessUI({bridge,getState,beginRefresh=()=>()=>{},notice=()=>{}}){
  let frame=0,pending=null,pendingKey='',manualPending=null,manualFinish=null,epoch=0;
  function check(){
    if(!getState())return Promise.resolve();
    const scopes=bridge.getActiveScopes(),key=JSON.stringify(scopes),generation=epoch;
    if(pending){
      if(key===pendingKey)return pending;
      return pending.catch(()=>{}).then(()=>generation===epoch?check():undefined);
    }
    const request=bridge.ensureFresh({scopes,force:true});
    pending=request;pendingKey=key;
    void request.finally(()=>{if(pending===request){pending=null;pendingKey='';}}).catch(()=>{});
    return request;
  }
  function refresh(){
    if(manualPending)return manualPending;
    if(!getState())return Promise.resolve();
    const generation=epoch;
    cancelAnimationFrame(frame);frame=0;
    manualFinish=beginRefresh();
    // Start the minimum 400 ms turn after the busy arrow has had a paint frame.
    const firstTurn=new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(resolve,400))));
    const checked=check().catch(()=>{if(generation===epoch)notice('Veriler yenilenemedi. İnternet bağlantınızı kontrol ediniz.',true);});
    const request=Promise.all([checked,firstTurn]).then(([result])=>result);
    manualPending=request;
    void request.finally(()=>{if(manualPending===request){manualFinish?.();manualFinish=null;manualPending=null;}});
    return request;
  }
  function enter(){
    if(frame||document.visibilityState==='hidden'||!getState()||!navigator.onLine||!bridge.getActiveScopes().length)return;
    frame=requestAnimationFrame(()=>{frame=0;void check().catch(()=>{});});
  }
  window.addEventListener('focus',enter);
  document.addEventListener('visibilitychange',enter);
  window.addEventListener('online',enter);
  return {refresh,enter,clear(){epoch++;cancelAnimationFrame(frame);frame=0;pending=null;pendingKey='';manualFinish?.();manualFinish=null;manualPending=null;}};
}
