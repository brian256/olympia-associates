// Clients type "I approve" or "I agree" here. The page sends nothing itself: it
// writes the approval out for the client to send from their own email or WhatsApp.
{
  const form = document.getElementById('approve');
  const status = document.getElementById('approve-status');
  const field = form.elements;
  const query = new URLSearchParams(location.search);
  let kind = Object.hasOwn(ACCEPTANCE, query.get('doc') ?? '') ? query.get('doc') : 'work-order';

  // Accept any capitals, spacing, quotation marks or full stop around the words.
  const plain = (text) => text.toLowerCase().replace(/[^a-z ]/g, '').replace(/ +/g, ' ').trim();

  const tabs = Object.entries(ACCEPTANCE).map(([key, { name, note }]) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'route sample-tab';
    tab.dataset.doc = key;
    tab.innerHTML = `<span><strong>${name}</strong><br>${note}</span>`;
    tab.addEventListener('click', () => choose(key));
    return tab;
  });
  document.getElementById('approve-docs').append(...tabs);

  const choose = (key) => {
    kind = key;
    const { phrase, confirm } = ACCEPTANCE[kind];
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.doc === kind));
    form.querySelectorAll('[data-payment]').forEach((box) => {
      box.hidden = kind !== 'payment';
      box.querySelector('input').disabled = box.hidden;
    });
    document.getElementById('approve-confirm').textContent = confirm;
    document.getElementById('approve-phrase').textContent = `“${phrase}”`;
    field.phrase.value = '';
    status.textContent = '';
  };

  const stop = (input, message) => {
    status.textContent = message;
    input.focus();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { name: title, phrase, confirm } = ACCEPTANCE[kind];
    const empty = [...form.querySelectorAll('input:not(:disabled)')].find((input) => !input.value.trim());
    if (empty) return stop(empty, `Please fill in: ${empty.labels[0].textContent.trim()}.`);
    if (plain(field.phrase.value) !== plain(phrase)) return stop(field.phrase, `Please type exactly “${phrase}”. If you don’t want to accept, leave this page and tell me what’s wrong.`);

    status.textContent = '';
    const value = (id) => field[id].value.trim();
    const now = new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'long' });
    const lines = [
      `${title}: ${value('ref')}`,
      `Dated: ${value('date')}`,
      ...(kind === 'payment' ? [`Amount: ${value('amount')}`, `Pay to: ${value('payee')}`] : []),
      '',
      `${phrase}.`,
      value('name'),
      `Typed on ${now}`,
      '',
      confirm,
    ];
    sendDialog({ ...CHRIS, subject: `${phrase}: ${title.toLowerCase()} ${value('ref')}`, text: lines.join('\n') });
  });

  form.addEventListener('input', () => (status.textContent = ''));

  field.ref.value = query.get('ref') ?? '';
  choose(kind);
}
