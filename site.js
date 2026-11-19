/* NextSkills Training UK — small behaviours: mobile menu, course filter, language toggle, sample question, enquiry form, cookie notice. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // mobile menu
  var btn = $('.menu-btn'), mob = $('.mobile');
  if (btn && mob) btn.addEventListener('click', function () {
    var open = mob.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // course filter chips (home)
  $$('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === chip); });
      var f = chip.dataset.filter;
      $$('[data-tag]').forEach(function (card) {
        card.hidden = f !== 'all' && card.dataset.tag.split(' ').indexOf(f) < 0;
      });
    });
  });

  // language toggle (course pages)
  var langBtns = $$('[data-lang]');
  if (langBtns.length) {
    var out = $('#lang-text');
    langBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        langBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        out.firstChild.nodeValue = 'Lessons and notes explained in ' + b.dataset.name + ' by ';
      });
    });
  }

  // sample question
  var quiz = $('.quiz');
  if (quiz) {
    var res = $('.result', quiz);
    $$('.opt', quiz).forEach(function (o) {
      o.addEventListener('click', function () {
        var ok = o.dataset.correct === '1';
        $$('.opt', quiz).forEach(function (x) {
          x.disabled = true;
          if (x.dataset.correct === '1') x.classList.add('right');
        });
        if (!ok) o.classList.add('wrong');
        res.hidden = false;
        res.style.color = ok ? 'var(--ok)' : 'var(--bad)';
        res.textContent = (ok ? 'Correct. ' : 'Not quite. ') + 'The test has 24 questions.';
      });
    });
  }

  // enquiry form: no backend yet, so this only shows the confirmation
  var form = $('form.f');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var done = $('#sent');
    form.hidden = true; done.hidden = false; done.focus();
  });

  // cookie notice
  var ck = $('.cookie');
  if (ck) {
    var seen = null;
    try { seen = localStorage.getItem('ns-cookies'); } catch (e) {}
    ck.hidden = !!seen;
    $$('button', ck).forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem('ns-cookies', b.dataset.choice); } catch (e) {}
        ck.hidden = true;
      });
    });
  }
})();
