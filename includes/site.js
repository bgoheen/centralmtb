// Central MTB shared behavior: mobile menu, footer year, email links.
// The menu and footer HTML live directly in each page so search engines and AI crawlers can read them.

// Mobile menu
(function(){
  var openBtn  = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-menu-close]');
  var sheet    = document.querySelector('[data-sheet]');
  if (!openBtn || !closeBtn || !sheet) return;
  function openSheet(){
    sheet.setAttribute('data-open','true');
    sheet.setAttribute('aria-hidden','false');
    openBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden';
  }
  function closeSheet(){
    sheet.setAttribute('data-open','false');
    sheet.setAttribute('aria-hidden','true');
    openBtn.setAttribute('aria-expanded','false');
    document.body.style.overflow='';
  }
  openBtn.addEventListener('click', openSheet);
  closeBtn.addEventListener('click', closeSheet);
  sheet.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', closeSheet);
  });
  document.addEventListener('keydown', function(e){
    if (e.key==='Escape' && sheet.getAttribute('data-open')==='true') closeSheet();
  });
})();

// Footer year
(function(){
  var y = document.getElementById('footer-year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Email links (address is built here so it is not in the page source)
(function(){
  var d1 = 'centralmtb', d2 = 'com';
  document.querySelectorAll('a[data-mail]').forEach(function(a){
    a.setAttribute('href', 'mailto:' + a.getAttribute('data-mail') + '@' + d1 + '.' + d2);
  });
})();
