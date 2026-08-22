/* Formulare Dollflowers: validare, honeypot, trimitere Web3Forms, confirmare. */
(function () {
  'use strict';
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TEL = /^[+\d][\d\s().-]{5,}$/;

  function msg(field, text) {
    var old = field.parentNode.querySelector('.kb-form-error-msg');
    if (old) old.remove();
    field.classList.toggle('has-error', !!text);
    field.setAttribute('aria-invalid', text ? 'true' : 'false');
    if (text) {
      var el = document.createElement('div');
      el.className = 'kb-form-error-msg';
      el.setAttribute('role', 'alert');
      el.textContent = text;
      field.parentNode.appendChild(el);
    }
  }

  function validate(form) {
    var ok = true, first = null;
    form.querySelectorAll('.kb-field').forEach(function (f) {
      var v = (f.value || '').trim(), err = '';
      if (f.dataset.required === 'yes' && !v) err = f.dataset.requiredMessage || 'Câmp obligatoriu';
      else if (v && f.type === 'email' && !EMAIL.test(v)) err = f.dataset.validationMessage || 'Adresă de email invalidă';
      else if (v && f.type === 'tel' && !TEL.test(v)) err = f.dataset.validationMessage || 'Număr de telefon invalid';
      else if (v && f.type === 'number' && (isNaN(+v) || (f.min && +v < +f.min) || (f.max && +v > +f.max))) err = f.dataset.requiredMessage || 'Valoare invalidă';
      msg(f, err);
      if (err) { ok = false; if (!first) first = f; }
    });
    if (first) first.focus();
    return ok;
  }

  function notice(form, cls, text) {
    var old = form.parentNode.querySelector('.kb-form-notice');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'kb-form-notice ' + cls;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.textContent = text;
    form.parentNode.appendChild(el);
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  document.querySelectorAll('form.kb-form[data-web3forms]').forEach(function (form) {
    form.querySelectorAll('.kb-field').forEach(function (f) {
      f.addEventListener('input', function () { if (f.classList.contains('has-error')) msg(f, ''); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      // honeypot: dacă e completat, „reușim” în liniște fără să trimitem
      var hp = form.querySelector('[name="botcheck"]');
      if (hp && hp.checked) { form.hidden = true; notice(form, 'kadence-blocks-form-success', form.dataset.success); return; }
      var btn = form.querySelector('.kb-forms-submit');
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Se trimite…';
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.botcheck = false;
      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.j || res.j.success !== true) throw new Error(res.j && res.j.message ? res.j.message : 'HTTP');
        form.hidden = true;
        notice(form, 'kadence-blocks-form-success', form.dataset.success);
      }).catch(function () {
        notice(form, 'kb-form-error-msg', form.dataset.error);
      }).finally(function () {
        btn.disabled = false; btn.textContent = label;
      });
    });
  });
})();
