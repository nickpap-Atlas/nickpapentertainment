/* Shared behaviour: nav, mobile menu, enquiry forms */
(function () {
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    var toggle = nav.querySelector('.nav-toggle');
    var links = nav.querySelector('.nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', function () {
        var open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        nav.classList.toggle('solid', open);
      });
      links.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') { links.classList.remove('open'); nav.classList.remove('solid'); toggle.setAttribute('aria-expanded', 'false'); }
      });
    }
  }

  document.querySelectorAll('.form-field select').forEach(function (sel) {
    var mark = function () { sel.classList.toggle('filled', !!sel.value); };
    sel.addEventListener('change', mark); mark();
  });

  document.querySelectorAll('form.booking-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.form-submit');
      var success = form.parentNode.querySelector('.form-success');
      var err = form.querySelector('.form-error');
      btn.disabled = true; btn.textContent = 'Sending…';
      var nm = (form.querySelector('[name=name]') || {}).value || '';
      var dt = (form.querySelector('[name=date]') || {}).value || '';
      var ev = (form.querySelector('[name=event_type]') || {}).value || '';
      var ref = Date.now().toString(36).slice(-5).toUpperCase();
      form.querySelector('[name=_subject]').value = 'Website Enquiry #' + ref + ' — ' + (ev ? ev + ' — ' : '') + (nm || 'New enquiry') + (dt ? ' — ' + dt : '');
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error('send failed'); })
        .then(function () {
          form.style.display = 'none';
          if (success) success.style.display = 'block';
          if (window.gtag) { var et = form.querySelector('[name=event_type]'); var hh = form.querySelector('[name=heard_about_us]'); gtag('event', 'generate_lead', { event_type: et ? et.value : '', heard_about_us: hh ? hh.value : '', form_page: location.pathname }); }
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = 'Send Enquiry →';
          if (!err) {
            err = document.createElement('p'); err.className = 'form-error';
            err.style.cssText = 'color:#ff8a8a;font-size:12px;margin-top:12px;line-height:1.7';
            form.appendChild(err);
          }
          err.innerHTML = 'Sorry, that didn’t send. Please try again, or call/text <a href="tel:0449104378" style="color:var(--gold)">0449 104 378</a> or email <a href="mailto:info@nickpapentertainment.com.au" style="color:var(--gold)">info@nickpapentertainment.com.au</a>.';
        });
    });
  });
})();

/* Click-to-play YouTube: nothing loads from YouTube until the visitor clicks. */
document.querySelectorAll('.yt-facade').forEach(function (box) {
  box.querySelector('button').addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.yt + '?autoplay=1&rel=0';
    f.title = box.dataset.title || 'Nick Pap Entertainment video';
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    box.innerHTML = ''; box.appendChild(f);
  });
});

/* Venue carousel arrows */
document.querySelectorAll('.carousel').forEach(function (c) {
  var track = c.querySelector('.carousel-track');
  c.querySelectorAll('.carousel-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var dir = Number(b.dataset.dir), max = track.scrollWidth - track.clientWidth;
      if (dir > 0 && track.scrollLeft >= max - 2) track.scrollTo({ left: 0, behavior: 'smooth' });
      else if (dir < 0 && track.scrollLeft <= 2) track.scrollTo({ left: max, behavior: 'smooth' });
      else track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
});
