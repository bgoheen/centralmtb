// Central MTB Footer Include

(function(){

  // Inject footer styles
  var style = document.createElement('style');
  style.textContent = `
    .footer-treeline {
      display: block;
      line-height: 0;
      background: #C2282D;
      margin-top: -2px;
    }
    .footer-treeline img {
      display: block;
      width: 100%;
      height: auto;
    }
    .cta-final { padding-bottom: 20px !important; }
    .footer {
      border-top: none !important;
    }
    .footer__brand-link {
      display: inline-block;
      line-height: 0;
    }
    .footer__brand { display: flex; align-items: center; gap: 22px; }
    .footer__brand-link { flex: none; }
    .footer__brand img { height: 96px !important; margin: 0 !important; max-width: none; }
    .footer__brand p { font-size: 15px !important; line-height: 1.6 !important; max-width: 34ch !important; color: #BABABA !important; }
    .footer__inner { grid-template-columns: 1fr 1fr; gap: 36px 24px !important; }
    .footer__inner > div:first-child { grid-column: 1 / -1; }
    .footer__bottom { display: grid !important; justify-content: stretch !important; justify-items: start; gap: 16px !important; }
    /* Phones: social links fill the fourth spot in the grid. Wider screens: icon buttons in the bottom row */
    .footer__social { display: none !important; }
    .footer__follow a svg { display: inline-block; vertical-align: middle; margin: -4px 10px -2px 0; }
    .footer__made svg { display: inline-block; vertical-align: -2px; margin: 0 2px; }
    @media (min-width: 720px) {
      .footer__inner { grid-template-columns: repeat(3, 1fr); }
      .footer__bottom { grid-template-columns: auto 1fr auto; align-items: center; }
      .footer__copy, .footer__made { white-space: nowrap; }
      .footer__made { justify-self: center; }
      .footer__follow { display: none; }
      .footer__social { display: flex !important; margin: 0 !important; justify-self: end; }
    }
    @media (min-width: 960px) {
      .footer__inner { grid-template-columns: minmax(0, 1fr) auto auto auto; gap: 40px clamp(48px, 6vw, 96px) !important; align-items: start; }
      .footer__inner > div:first-child { grid-column: auto; align-self: center; }
      .footer__bottom { grid-template-columns: 1fr auto 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Treeline transition
  var treeline = document.createElement('div');
  treeline.innerHTML = '<div class="footer-treeline" aria-hidden="true"><img src="/images/treeline.png" alt=""></div>';
  document.body.appendChild(treeline.firstElementChild);

  // Footer
  var footer = document.createElement('div');
  footer.innerHTML = `
<footer class="footer">
  <div class="footer__inner">
    <div>
      <div class="footer__brand">
        <a href="/" aria-label="Central MTB Home" class="footer__brand-link">
          <img src="/images/logo.png" alt="St. Paul Central Mountain Bike Team" width="127" height="240">
        </a>
        <p>Youth mountain biking for grades 6&ndash;12.<br>A volunteer-run program affiliated with the Minnesota Cycling Association.</p>
      </div>
    </div>
    <div class="footer__col">
      <h4>Ride</h4>
      <ul>
        <li><a href="/try-it-ride">Try-It-Ride</a></li>
        <li><a href="/girls">Girls Try-It-Ride</a></li>
        <li><a href="/parent-guide">Parent Guide</a></li>
        <li><a href="/equipment-guide">Equipment Guide</a></li>
      </ul>
    </div>
    <div class="footer__col">
      <h4>The Team</h4>
      <ul>
        <li><a href="/coach-bios">Coach Bios</a></li>
        <li><a href="/captain">Captain Application</a></li>
        <li><a href="/lettering-criteria">Lettering Criteria</a></li>
        <li><a href="/media">Media</a></li>
      </ul>
    </div>
    <div class="footer__col">
      <h4>Support</h4>
      <ul>
        <li><a href="/sponsor">Become a Sponsor</a></li>
        <li><a href="https://shop.centralmtb.com/">Shop</a></li>
        <li><a href="#" data-mail="hello">Contact</a></li>
      </ul>
    </div>
    <div class="footer__col footer__follow">
      <h4>Follow</h4>
      <ul>
        <li><a href="https://www.instagram.com/spcmtb_official" target="_blank" rel="noopener"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>Instagram</a></li>
        <li><a href="https://www.tiktok.com/@centralmtb" target="_blank" rel="noopener"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>TikTok</a></li>
      </ul>
    </div>
  </div>
  <div class="footer__bottom">
    <span class="footer__copy">&copy; <span id="footer-year"></span> St.&nbsp;Paul Central Mountain Bike Team</span>
    <span class="footer__made">Made with <svg width="15" height="15" viewBox="0 0 24 24" fill="#C2282D" role="img" aria-label="love"><path d="M12 21s-9.5-5.9-9.5-12.6A5.4 5.4 0 0 1 12 5a5.4 5.4 0 0 1 9.5 3.4C21.5 15.1 12 21 12 21z"/></svg> and dirt in Minnesota</span>
    <div class="footer__social">
      <a href="https://www.instagram.com/spcmtb_official" target="_blank" rel="noopener" aria-label="Central MTB on Instagram">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
      </a>
      <a href="https://www.tiktok.com/@centralmtb" target="_blank" rel="noopener" aria-label="Central MTB on TikTok">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>
      </a>
    </div>
  </div>
</footer>`;

  document.body.appendChild(footer.firstElementChild);

  // Year
  var y = document.getElementById('footer-year');
  if (y) y.textContent = new Date().getFullYear();

  // Email hydration (Cloudflare-safe)
  var d1 = 'centralmtb', d2 = 'com';
  document.querySelectorAll('a[data-mail]').forEach(function(a){
    a.setAttribute('href', 'mailto:' + a.getAttribute('data-mail') + '@' + d1 + '.' + d2);
  });
})();
