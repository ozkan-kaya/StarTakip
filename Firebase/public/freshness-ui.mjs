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
export function installFreshnessUI({bridge,getState}){
  let frame=0,pending=null;
  function refreshInBackground(){
    if(frame||pending||document.visibilityState==='hidden'||!getState()||!navigator.onLine)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(!getState()||!navigator.onLine)return;
      const request=bridge.ensureFresh().catch(()=>{});
      pending=request;
      void request.finally(()=>{if(pending===request)pending=null;});
    });
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button,a');
    if(!button||button.disabled||button.closest('.pin-dialog,#profileDialog'))return;
    if(button.matches('header nav [data-tab],#brandHome,[data-page-target],[data-module-page],[data-detail-type],[data-edit-party],[data-edit-product],[data-product-tool],[data-party-payment],[data-statement],[data-detail-statement],[data-quick-line]')||
      /\b(openUnifiedEntry|openTradeModal|openPaymentModal|openStockModal|openPartyModal|openProductModal|openNoteModal|editMaster|show)\s*\(/.test(button.getAttribute('onclick')||''))refreshInBackground();
  },true);
  window.addEventListener('focus',refreshInBackground);
  document.addEventListener('visibilitychange',refreshInBackground);
  window.addEventListener('online',refreshInBackground);
  return {clear(){cancelAnimationFrame(frame);frame=0;pending=null;}};
}
