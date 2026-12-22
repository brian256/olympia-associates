const CHRIS = { email: 'chrisinkla@gmail.com', whatsapp: '256775887644' };

const labelOf = (field) => field.labels[0].textContent.trim();

const showRoute = (form, route) =>
  form.querySelectorAll('[data-route]').forEach((el) => {
    const on = el.dataset.route === route;
    el.hidden = !on;
    // Fields in a hidden route must not block the form or join the message.
    el.querySelectorAll('input, select, textarea, button').forEach((f) => (f.disabled = !on));
  });

const messageFrom = (form) =>
  [...form.elements]
    .filter((f) => f.matches('input, select, textarea') && f.type !== 'radio' && !f.disabled)
    .filter((f) => (f.type === 'checkbox' ? f.checked : f.value.trim()))
    .map((f) => (f.type === 'checkbox' ? labelOf(f) : `${labelOf(f)}\n${f.value.trim()}`))
    .join('\n\n');

document.querySelectorAll('[data-form]').forEach((form) => {
  const radios = [...form.querySelectorAll('input[name=route]')];
  const chosen = () => radios.find((r) => r.checked);

  if (radios.length) {
    // contact/#urgent opens the matching route.
    const fromHash = () => {
      const match = radios.find((r) => r.value === location.hash.slice(1));
      if (match) match.checked = true;
      showRoute(form, chosen().value);
    };
    radios.forEach((r) => r.addEventListener('change', () => showRoute(form, r.value)));
    addEventListener('hashchange', fromHash);
    fromHash();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const subject = radios.length
      ? chosen().closest('label').querySelector('strong').textContent
      : 'Book a private call';
    const name = form.elements.name.value.trim();
    sendDialog({ ...CHRIS, subject: `${subject}: ${name}`, text: `${subject}\n\n${messageFrom(form)}` });
  });
});
