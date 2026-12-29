/* helloJoe short lead forms: tag each message with the page it came from,
   and stop double submits. Forms submit the normal way, so they still work
   with JavaScript turned off. */
(function(){
  var forms=document.querySelectorAll('form[data-hj-quick]');
  for(var i=0;i<forms.length;i++){(function(form){
    form.addEventListener('submit',function(){
      var tag=form.querySelector('input[name="services"]');
      if(tag && tag.value.indexOf(' | page: ')===-1){
        tag.value=tag.value+' | page: '+location.pathname;
      }
      var btn=form.querySelector('button[type="submit"]');
      if(btn){
        btn.setAttribute('data-label',btn.textContent);
        btn.textContent=form.getAttribute('data-sending')||'Sending…';
        setTimeout(function(){btn.disabled=true},0);
        setTimeout(function(){btn.disabled=false;btn.textContent=btn.getAttribute('data-label')},8000);
      }
    });
  })(forms[i]);}
})();
