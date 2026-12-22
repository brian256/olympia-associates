// Shows a finished message for the visitor to copy, email or send on WhatsApp.
// The site sends and stores nothing itself.
const sendDialog = (() => {
  const box = document.createElement('dialog');
  box.className = 'send';
  box.setAttribute('aria-labelledby', 'send-title');
  box.innerHTML = `
    <h2 id="send-title" class="h2">Your message is ready</h2>
    <p class="plain"><strong>It hasn’t been sent yet.</strong> Copy it into an email to <a id="send-address"></a>, or use a button to open it already filled in.</p>
    <textarea id="send-text" class="textarea" rows="9" readonly aria-label="Your message"></textarea>
    <div class="send-buttons">
      <button id="send-copy" type="button" class="cta button">Copy message</button>
      <a id="send-email" class="button send-second">Open in email</a>
      <a id="send-whatsapp" class="button send-second" target="_blank" rel="noopener">Open in WhatsApp</a>
    </div>
    <p id="send-status" class="plain" role="status"></p>
    <button id="send-close" type="button" class="send-close">Go back and edit</button>`;
  document.body.append(box);
  const el = (id) => box.querySelector(`#send-${id}`);

  el('close').addEventListener('click', () => box.close());
  el('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el('text').value);
      el('status').textContent = `Copied. Now paste it into an email to ${el('address').textContent}.`;
    } catch {
      el('text').select();
      el('status').textContent = 'Copying is blocked here. The message is selected, so copy it by hand.';
    }
  });

  // whatsapp is a number in international form, or '' to let the sender choose who gets it.
  return ({ email, whatsapp, subject, text }) => {
    const body = encodeURIComponent(text);
    el('address').textContent = email;
    el('address').href = `mailto:${email}`;
    el('text').value = text;
    el('email').href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    el('whatsapp').href = `https://wa.me/${whatsapp}?text=${body}`;
    // Some email and chat apps cut off long links without saying so.
    el('status').textContent = body.length > 1800 ? 'This is a long message. Copying it is the safest way, because some apps cut off the end.' : '';
    box.showModal();
    el('text').scrollTop = 0;
  };
})();
