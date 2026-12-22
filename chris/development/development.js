// Answers live in this browser only, until Chris sends them himself.
const KEY = 'chris-development-answers';
const fields = [...document.querySelectorAll('#dev-form input, #dev-form textarea')];
const $ = (id) => document.getElementById(id);

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(fields.map((f) => [f.id, f.value]))));
    return true;
  } catch {
    return false;
  }
};

const filled = () => fields.filter((f) => f.value.trim());

const message = () =>
  ['Details for my site, from Chris', ...filled().map((f) => `${f.dataset.label}\n${f.value.trim()}`)].join('\n\n');

const refresh = (saved = true) => {
  const count = filled().length;
  if (!count) $('dev-count').textContent = 'Nothing filled in yet.';
  else
    $('dev-count').textContent =
      `${count} of ${fields.length} filled in. ` +
      (saved ? 'Saved on this device, not sent yet.' : 'This browser can’t save them, so send before you close the page.');
};

const stored = load();
fields.forEach((f) => {
  f.value = stored[f.id] || '';
  f.addEventListener('input', () => refresh(save()));
});
refresh();

$('dev-form').addEventListener('submit', (event) => event.preventDefault());

$('dev-send').addEventListener('click', () => {
  if (!filled().length) {
    $('dev-count').textContent = 'Fill in at least one answer first.';
    return;
  }
  sendDialog({ email: 'hello@olympia-associates.ca', whatsapp: '', subject: 'Details for Chris Mpanga’s site', text: message() });
});

$('dev-clear').addEventListener('click', () => {
  if (!confirm('Clear everything you’ve written on this page?')) return;
  fields.forEach((f) => (f.value = ''));
  refresh(save());
});
