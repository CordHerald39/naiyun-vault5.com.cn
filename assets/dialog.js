(function(){
  var seed = Date.now() % 100000;
  var l = document.getElementById('popup-shop-left');
  if (l) { l.textContent = '0' + (seed % 9 + 1) + ' : ' + ('0' + (seed % 60)).slice(-2); }
  function showBox(){
    var box = document.getElementById('popup-overlay');
    if (box) { box.style.display = 'flex'; }
  }
  function hideBox(){
    var box = document.getElementById('popup-overlay');
    if (box) { box.style.display = 'none'; }
  }
  document.addEventListener('DOMContentLoaded', function(){
    showBox();
    var c = document.querySelector('.popup-close');
    if (c) { c.addEventListener('click', hideBox); }
    var o = document.getElementById('popup-overlay');
    if (o) { o.addEventListener('click', function(e){ if (e.target === o) { hideBox(); } }); }
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { hideBox(); } });
  });
  var img = document.querySelector('.popup-image');
  if (img) { img.addEventListener('error', function(){ this.style.display = 'none'; }); }
})();