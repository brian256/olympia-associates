// Set this to the address that receives form posts. While it is empty, the
// forms show the draft notice and send nothing.
const FORM_ENDPOINT = '';

const show = (root, name, value) =>
  root.querySelectorAll(`[data-${name}]`).forEach((el) => {
    const on = el.dataset[name] === value;
    el.hidden = !on;
    if (name === 'route') {
      // Fields in a hidden route must not block or join the submission.
      el.querySelectorAll('input, select, textarea, button').forEach((f) => (f.disabled = !on));
    }
  });

document.querySelectorAll('[data-form]').forEach((form) => {
  const box = form.closest('section');
  const radios = [...form.querySelectorAll('input[name=route]')];

  const pick = (route) => {
    show(form, 'route', route);
    show(box, 'state', 'open');
  };

  if (radios.length) {
    // contact.html#urgent opens the matching route.
    const fromHash = () => {
      const match = radios.find((r) => r.value === location.hash.slice(1));
      if (match) match.checked = true;
      pick(radios.find((r) => r.checked).value);
    };
    radios.forEach((r) => r.addEventListener('change', () => pick(r.value)));
    addEventListener('hashchange', fromHash);
    fromHash();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = box.querySelector('[data-state=sent] [role=status]');
    if (FORM_ENDPOINT) {
      const [title, text] = [status.querySelector('h2, h3'), status.querySelector('p')];
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form) });
        if (!res.ok) throw new Error(res.status);
        title.textContent = 'Chris has your message';
        text.textContent = 'He will reply to the number or email you gave.';
        form.reset();
      } catch {
        title.textContent = 'Your message did not go through';
        text.textContent = 'Nothing was lost. Go back to try again, or use the phone number on this page.';
      }
    }
    show(box, 'state', 'sent');
  });

  box.querySelector('[data-reset]').addEventListener('click', () => show(box, 'state', 'open'));
});
