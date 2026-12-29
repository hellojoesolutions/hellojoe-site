/* helloJoe AI assistant: loads the chat only after the visitor clicks. */
(function(){
  var AGENT='agent_3001mazq8yfpfmx82n1b7d5nn048';
  var path=location.pathname;
  if(/^\/(thanks|es\/gracias)/.test(path) || window.top!==window.self) return;
  var es=/^\/es(\/|$)/.test(path), loaded=false;
  var btn=document.createElement('button');
  btn.type='button'; btn.id='hjAiLaunch'; btn.className='hj-ai-launch';
  btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 6h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-7l-4 3.5V16H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg><span class="hj-ai-l">'+(es?'Pregúntale a nuestra IA':'Ask our AI assistant')+'</span><span class="hj-ai-s" aria-hidden="true">'+(es?'IA':'Ask AI')+'</span>';
  function saveLead(p){
    p=p||{};
    return new Promise(function(resolve){
      var done=false, frame=document.createElement('iframe'), form=document.createElement('form');
      function finish(msg){ if(done) return; done=true; resolve(msg); setTimeout(function(){ frame.remove(); form.remove(); },1500); }
      if(!p.name || !p.phone){ return finish('Problem: a name and a phone number are both needed.'); }
      frame.name='hjLeadFrame'+Date.now(); frame.title='Lead form'; frame.hidden=true; frame.setAttribute('aria-hidden','true'); frame.tabIndex=-1;
      form.method='POST'; form.action='/thanks.html'; form.target=frame.name; form.hidden=true;
      var data={'form-name':'hellojoe-lead', services:'AI assistant chat | page: '+path, callType:'Chat', 'bot-field':'',
        business:p.business||'', industry:'', website:'', name:p.name, phone:p.phone, email:'', context:p.need||'', date:'', time:p.best_time||''};
      Object.keys(data).forEach(function(k){ var i=document.createElement('input'); i.type='hidden'; i.name=k; i.value=String(data[k]).slice(0,600); form.appendChild(i); });
      frame.addEventListener('load',function(){
        var ok=false; try{ ok=/thanks|gracias/.test(frame.contentWindow.location.pathname); }catch(e){}
        if(frame.dataset.sent){ finish(ok?'Saved. Joe has the message.':'Problem: the message may not have been delivered.'); }
      });
      document.body.appendChild(frame); document.body.appendChild(form);
      frame.dataset.sent='1'; form.submit();
      setTimeout(function(){ finish('Problem: the message may not have been delivered.'); },12000);
    });
  }
  function open(){
    if(loaded) return; loaded=true;
    btn.disabled=true; btn.setAttribute('aria-busy','true');
    var w=document.createElement('elevenlabs-convai'); w.setAttribute('agent-id',AGENT);
    w.addEventListener('elevenlabs-convai:call',function(e){ if(e.detail&&e.detail.config){ e.detail.config.clientTools={save_lead:saveLead}; } });
    var s=document.createElement('script'); s.src='https://unpkg.com/@elevenlabs/convai-widget-embed'; s.async=true;
    s.onload=function(){ setTimeout(function(){ btn.hidden=true; },600); };
    s.onerror=function(){ loaded=false; btn.disabled=false; btn.removeAttribute('aria-busy'); btn.classList.add('hj-ai-err'); btn.querySelector('.hj-ai-l').textContent=es?'Chat no disponible. Llama al (956) 884-1418':'Chat unavailable. Call (956) 884-1418'; };
    document.body.appendChild(w); document.body.appendChild(s);
  }
  btn.addEventListener('click',open);
  function mount(){ document.body.appendChild(btn); }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',mount); } else { mount(); }
})();

/* Keyboard support for the request pop-up: move focus in, keep it in, give it back. */
(function(){
  var modal=document.getElementById('leadModal'); if(!modal) return;
  var opener=null, wasOpen=false;
  function shown(el){ return !!(el && el.getClientRects().length && getComputedStyle(el).visibility!=='hidden'); }
  function items(){ return Array.prototype.filter.call(modal.querySelectorAll('a[href],button:not([disabled]),input:not([type="hidden"]):not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'),function(el){ return shown(el) && el.tabIndex>-1; }); }
  function check(){
    var open=shown(modal);
    if(open && !wasOpen){
      modal.setAttribute('role','dialog'); modal.setAttribute('aria-modal','true');
      if(!modal.getAttribute('aria-label') && !modal.getAttribute('aria-labelledby')) modal.setAttribute('aria-label','Request your free AI game plan');
      if(!modal.contains(document.activeElement)){ var f=items()[0]; if(f) f.focus(); }
    }
    if(!open && wasOpen && opener && document.contains(opener)){ opener.focus(); opener=null; }
    wasOpen=open;
  }
  document.addEventListener('click',function(e){
    var o=e.target.closest && e.target.closest('.js-open'); if(o) opener=o;
    setTimeout(check,60); setTimeout(check,400);
  },true);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){ setTimeout(check,60); setTimeout(check,400); return; }
    if(e.key!=='Tab' || !shown(modal)) return;
    var list=items(); if(!list.length) return;
    var first=list[0], last=list[list.length-1], a=document.activeElement;
    if(!modal.contains(a)){ e.preventDefault(); first.focus(); }
    else if(e.shiftKey && a===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && a===last){ e.preventDefault(); first.focus(); }
  });
})();
