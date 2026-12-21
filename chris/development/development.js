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
  ['Details for my site, from Chris', ...filled().map((f) => `*${f.dataset.label}*\n${f.value.trim()}`)].join('\n\n');

const refresh = (saved = true) => {
  const count = filled().length;
  const text = encodeURIComponent(message());
  $('dev-whatsapp').href = `https://wa.me/?text=${text}`;
  $('dev-email').href = `mailto:hello@olympia-associates.ca?subject=${encodeURIComponent('Details for Chris Mpanga’s site')}&body=${text}`;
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

['dev-whatsapp', 'dev-email'].forEach((id) =>
  $(id).addEventListener('click', (event) => {
    if (filled().length) return;
    event.preventDefault();
    $('dev-count').textContent = 'Fill in at least one answer first.';
  }),
);

$('dev-copy').addEventListener('click', async () => {
  if (!filled().length) {
    $('dev-count').textContent = 'Fill in at least one answer first.';
    return;
  }
  try {
    await navigator.clipboard.writeText(message());
    $('dev-count').textContent = 'Copied. Paste it into your chat with Brian.';
  } catch {
    $('dev-count').textContent = 'Copying didn’t work here. Use WhatsApp or email instead.';
  }
});

$('dev-clear').addEventListener('click', () => {
  if (!confirm('Clear everything you’ve written on this page?')) return;
  fields.forEach((f) => (f.value = ''));
  refresh(save());
});
