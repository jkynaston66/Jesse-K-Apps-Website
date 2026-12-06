const toggle=document.querySelector('.nav-toggle');const nav=document.querySelector('.nav-links');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')})}document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

// This file is shared by the public marketing pages only.
(() => {
  if (location.origin !== 'https://jessekapps.com') return;
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const footer = document.querySelector('.site-footer');
  if (!canonical?.startsWith(location.origin + '/') || !footer || document.getElementById('analytics-options')) return;

  const id = 'G-KJEQTP50CT';
  const preference = '__Host-jka-analytics';
  const maxAge = 180 * 86400;
  const disableKey = 'ga-disable-' + id;
  let started = false;

  function choice() {
    return document.cookie.split('; ').find(cookie => cookie.startsWith(preference + '='))?.split('=')[1];
  }

  function start() {
    if (started || choice() !== 'yes') return;
    started = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    const path = new URL(canonical).pathname;
    const product = path.match(/^\/(?:products|sports)\/([^/]+)\/$/);
    gtag('config', id, {
      page_location: canonical,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      content_group: product ? 'Product: ' + product[1] : 'Marketing website',
      cookie_domain: 'none', cookie_expires: maxAge, cookie_update: false,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }

  function clearAnalytics() {
    window[disableKey] = true;
    for (const pair of document.cookie.split('; ')) {
      const key = pair.split('=')[0];
      if (key === '_ga' || key === '_ga_' + id.slice(2)) {
        document.cookie = key + '=; Path=/; Max-Age=0; Secure; SameSite=Lax';
      }
    }
  }

  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/assets/css/analytics-choice.css';
  document.head.append(sheet);
  const panel = document.createElement('aside');
  panel.id = 'analytics-options';
  panel.setAttribute('aria-label', 'Analytics cookies');
  panel.innerHTML = '<strong>Allow analytics cookies?</strong><p>Help us see which product pages people visit and which app store links they use. Google Analytics runs only if you allow it. <a href="/privacy/#website-analytics">Privacy details</a></p><div><button type="button" value="no">Decline</button><button type="button" value="yes">Allow analytics</button></div>';
  const manage = document.createElement('button');
  manage.type = 'button';
  manage.className = 'analytics-preferences';
  manage.textContent = 'Cookie settings';
  manage.setAttribute('aria-controls', panel.id);
  (footer.querySelector('.footer-links') || footer).append(manage);
  document.body.append(panel);
  function display(open) {
    panel.hidden = !open;
    manage.setAttribute('aria-expanded', String(open));
  }
  manage.addEventListener('click', () => {
    display(true);
    panel.querySelector('button').focus();
  });
  function sync() {
    const saved = choice();
    if (saved === 'yes') start();
    else {
      clearAnalytics();
      if (started) { location.reload(); return; }
    }
    display(saved !== 'yes' && saved !== 'no');
  }
  const updates = typeof BroadcastChannel === 'function' ? new BroadcastChannel('jka-analytics-choice') : null;
  if (updates) updates.onmessage = sync;
  panel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const wasOpenFromFooter = manage.getBoundingClientRect().top < innerHeight;
    document.cookie = preference + '=' + button.value + '; Path=/; Max-Age=' + maxAge + '; Secure; SameSite=Lax';
    if (button.value === 'no') clearAnalytics();
    updates?.postMessage('changed');
    sync();
    if (!choice()) display(false);
    if (wasOpenFromFooter) manage.focus({preventScroll:true});
  });
  window.addEventListener('pageshow', sync);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) sync();
  });
  sync();
})();
