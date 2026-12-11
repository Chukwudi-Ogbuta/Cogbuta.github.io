// v2 hero: live Paris clock + tap-to-open for the photo and skill chips on touch screens
(function(){
  // live clock in the top bar
  function tick(){var e=document.getElementById('ck');if(e)e.textContent='Paris '+new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'});}
  tick();setInterval(tick,30000);
  // on touch screens there is no hover, so a tap toggles the card instead
  var touch = window.matchMedia('(hover: none)').matches;   // phones and tablets: the pop-ups are switched off
  document.querySelectorAll('.pc>button,.me').forEach(function(el){
    el.addEventListener('click',function(ev){
      if(touch)return;
      var box=el.classList.contains('me')?el:el.parentNode;
      if(ev.target.closest('a'))return;            // let real links work
      var was=box.classList.contains('open');
      document.querySelectorAll('.pc.open,.me.open').forEach(function(o){o.classList.remove('open');});
      if(!was)box.classList.add('open');
    });
  });
  // close any open card when tapping elsewhere
  document.addEventListener('click',function(ev){if(!ev.target.closest('.pc,.me'))document.querySelectorAll('.pc.open,.me.open').forEach(function(o){o.classList.remove('open');});});
  // "See the project" buttons reuse the existing jump-to-project behaviour
  document.querySelectorAll('.pcard [data-jump]').forEach(function(b){b.onclick=function(){var c=document.querySelectorAll('.proj')[+b.dataset.jump-1];if(c)c.scrollIntoView({behavior:'smooth',block:'center'});};});
})();
