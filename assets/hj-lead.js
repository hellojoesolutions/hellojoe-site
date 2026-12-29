/* helloJoe short lead forms: tag each message with the page it came from,
   and stop double submits. Forms still work with JavaScript turned off.
   Netlify shows one thank-you page per form name, so a form that needs a
   different one (Spanish) sets data-hj-next and is sent in the background. */
(function(){
  var forms=document.querySelectorAll('form[data-hj-quick]');
  for(var i=0;i<forms.length;i++){(function(form){
    var next=form.getAttribute('data-hj-next');
    form.addEventListener('submit',function(e){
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
      if(next && window.fetch && window.URLSearchParams && window.FormData){
        e.preventDefault();
        var body=new URLSearchParams(new FormData(form)).toString();
        fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body})
          .then(function(r){if(!r.ok)throw new Error('send failed');location.href=next;})
          .catch(function(){form.submit();});
      }
    });
  })(forms[i]);}
})();
