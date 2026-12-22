// Terms and privacy open as boxes from the footer links to #terms and #privacy.
// Keep the promises here in step with templates/01-client-agreement.md.
const LEGAL = {
  terms: `
    <h2 id="legal-title" class="h2">Terms of service</h2>
    <p class="plain">Chris Mpanga. Last updated December 2026.</p>
    <p class="legal-note"><strong>Draft.</strong> A Ugandan advocate still has to review these terms. Until then, the work order or agreement you approve is what counts.</p>
    <h3>1. Who you’re dealing with</h3>
    <p>I’m John Chris Mpanga, trading as [business name], registration number [number], of [address], Uganda. Olympia &amp; Associates hosts this website. Your agreement is with me, not with them.</p>
    <h3>2. When these terms apply</h3>
    <p>They cover your use of this site and the work I do for you. A one-off job also has a written work order, and repeating work has a written agreement. If they say something different from this page, they come first.</p>
    <p>You accept them by typing “I approve” for a work order, or “I agree” for an agreement, with your full name, from an email address or number we’ve agreed. That counts as your signature. Once I receive it, the document is fully executed and binds us both.</p>
    <p>Even then, no work starts until I have a copy of your ID and have checked that it’s genuine.</p>
    <h3>3. What I do</h3>
    <p>I look after property, pay approved bills and run private errands in Kampala, Wakiso, Entebbe and Mukono. Your work order or agreement says what I’ll do, by when and what it costs. Sending me a message or an intake form doesn’t commit either of us.</p>
    <h3>4. What I don’t do</h3>
    <ul>
      <li>I don’t give legal, tax, medical or investment advice.</li>
      <li>I don’t handle powers of attorney, wills or land transfers. A lawyer does those.</li>
      <li>I don’t sign in your name, or sell or charge your property.</li>
      <li>I don’t borrow, lend or invest your money.</li>
      <li>I’m not an emergency, security or medical service. In any emergency, call the police on 999 first.</li>
    </ul>
    <h3>5. When you can reach me</h3>
    <p>I answer from 5 am to 9 pm, East Africa Time. Leave a text at other times and I’ll see it within a few hours. Round-the-clock access is a paid option, and applies only if your agreement includes it.</p>
    <h3>6. Fees and expenses</h3>
    <p>You see the price in writing before any work starts. Expenses are charged at cost, with receipts, up to the limit in your work order or agreement. Invoices are due within [7 days].</p>
    <h3>7. Your money</h3>
    <ul>
      <li>I keep it apart from my own and use it only for payments you’ve approved.</li>
      <li>I pay nothing until you’ve approved the amount and the payee in writing. The only exception is the emergency limit you set in writing.</li>
      <li>You get a receipt for every payment and a regular statement.</li>
      <li>I return unspent money within [14 days] of you asking, less only approved costs.</li>
    </ul>
    <h3>8. No hidden interests</h3>
    <p>I take no commission or gift from anyone connected to your job unless I’ve told you and you’ve agreed in writing.</p>
    <h3>9. What I need from you</h3>
    <p>Before any work starts, I need a copy of a valid government ID, and I check that it’s genuine. If I can’t confirm it, I don’t start, and I return any money you’ve sent. For a job about property, I also need something that shows it’s yours, or that you may decide on it.</p>
    <p>Tell me the truth about the job, including any dispute over the property or money. Ask me to act only on things you have the right to decide. Answer approval requests in time, because a late answer can delay the work.</p>
    <h3>10. Other people’s work</h3>
    <p>If a job needs a lawyer, surveyor or contractor, you approve them first. They’re responsible for their own work. I’m responsible for the care I take in finding, instructing and checking them.</p>
    <h3>11. AI tools</h3>
    <p>I may use AI software to sort requests, draft reports and keep records. I check anything important before it reaches you. AI never approves a payment or makes a decision for you, and you can ask me not to use it on a particular matter.</p>
    <h3>12. Privacy</h3>
    <p>I don’t discuss your affairs with anyone you haven’t named, including relatives, unless the law requires it. The privacy statement, also in the footer, has the details.</p>
    <h3>13. Responsibility</h3>
    <p>I’ll act honestly and with reasonable care, and I must make good any money of yours that I misuse or can’t account for. I can’t promise what a court, an office, a contractor or a relative will do. Your work order or agreement sets any limit on other losses. Nothing here limits liability that the law doesn’t allow to be limited.</p>
    <h3>14. Ending the work</h3>
    <p>Either of us can cancel a one-off job in writing at any time. An agreement for repeating work ends with [30 days’] written notice, or at once if the other seriously breaks it. Within [14 days] I hand over keys, documents and records, return unspent money and send a final statement. You pay for work already done and approved.</p>
    <h3>15. If something goes wrong</h3>
    <p>Tell me first. I’ll reply in writing within [5 working days]. If that doesn’t settle it, we try [mediation] before going to court. The laws of Uganda apply.</p>
    <h3>16. Changes</h3>
    <p>If I change these terms, I’ll update the date above. Work we’ve already agreed stays on the terms we agreed it on.</p>
    <h3>17. Contact</h3>
    <p><a href="mailto:chrisinkla@gmail.com">chrisinkla@gmail.com</a><br><a href="tel:+256775887644">+256 775 887 644</a></p>`,
  privacy: `
    <h2 id="legal-title" class="h2">Privacy statement</h2>
    <p class="plain">Chris Mpanga. Last updated December 2026.</p>
    <p class="legal-note"><strong>Draft.</strong> A Ugandan advocate still has to review this statement.</p>
    <ul>
      <li><strong>Your business stays yours.</strong> I don’t sell your information, or share it with relatives you haven’t named.</li>
      <li><strong>This site keeps no copy of your messages.</strong> You send them to me yourself, by email or WhatsApp.</li>
      <li><strong>You’re in control.</strong> Ask to see, correct or delete what I hold about you.</li>
    </ul>
    <h3>1. Who is responsible</h3>
    <p>I am: John Chris Mpanga, trading as [business name], of [address], Uganda. I follow Uganda’s Data Protection and Privacy Act, 2019. If you live elsewhere, your own country’s law may give you more rights.</p>
    <h3>2. What I collect</h3>
    <ul>
      <li>Your name, contact details, city and time zone</li>
      <li>What you tell me about a property, payment or family matter</li>
      <li>A copy of your ID, with your name, date of birth, ID number, issue and expiry dates, and who issued it, before any work starts</li>
      <li>Something that shows a property is yours, or that you may decide on it</li>
      <li>Approvals, receipts, statements, photos and reports from each job</li>
      <li>Details of other people a job involves, such as a tenant or a parent</li>
    </ul>
    <p>Money, health and beliefs get extra protection under Ugandan law. Share them only when a job needs them, and never send PINs, passwords or full bank details through this site. You choose what to tell me, but I may not be able to take a job without the facts it depends on.</p>
    <h3>3. Why I use it</h3>
    <p>To answer you, check who you are, agree the work, do it, report on it and keep proper accounts. I rely on your consent, on our agreement, or on what the law requires. I don’t use your details for advertising.</p>
    <h3>4. What this website does</h3>
    <ul>
      <li>The forms write out a message on your own device. Nothing reaches me until you send it.</li>
      <li>The intake form saves your answers in your browser so you can come back to them. Clear them when you finish, above all on a shared device.</li>
      <li>The site sets no advertising or tracking cookies.</li>
      <li>GitHub hosts the pages and Google supplies the fonts, so both receive your IP address when you visit.</li>
    </ul>
    <h3>5. Who sees it</h3>
    <ul>
      <li>People you’ve named, and only what you’ve said they may know</li>
      <li>People a job needs, such as a school, contractor or lawyer, and only the part they need</li>
      <li>The services I work with: Gmail, WhatsApp, the cloud service that holds private uploads, and any others listed in your work order or agreement</li>
      <li>Whoever I need to ask to confirm that your ID is genuine, and only for that</li>
      <li>The authorities, where the law requires it</li>
    </ul>
    <h3>6. AI tools</h3>
    <p>I may use AI software to sort requests, draft reports and keep records, so it may process your information. Your work order or agreement names the service and asks for your consent. You can ask me not to use it on a particular matter.</p>
    <h3>7. Outside Uganda</h3>
    <p>Email, messaging and AI services may store information in other countries. Your work order or agreement asks for your consent to that.</p>
    <h3>8. How long I keep it</h3>
    <p>If we don’t work together, I delete your enquiry after [period], and any copy of your ID at once. Client records are kept for [period], then deleted or returned to you.</p>
    <h3>9. Keeping it safe</h3>
    <p>I keep client records private and limit who can open them. The copy of your ID is filed separately from your other papers. You send it through a private upload link, which opens with a one-time code sent to your email. Please don’t send it through the forms on this site, or by WhatsApp or email. No system is perfect. If your information is lost or seen by someone who shouldn’t have it, I’ll tell you promptly and report it to the Personal Data Protection Office as the law requires.</p>
    <h3>10. Your rights</h3>
    <p>You can ask to see what I hold, correct it, delete it, or stop me using it. You can also withdraw your consent, though I may then have to stop the work. I’ll answer a request to see your information within 30 days, and a request to stop using it within 14 days. I may need to check who you are first.</p>
    <h3>11. Children</h3>
    <p>I don’t collect a child’s information without a parent or guardian’s consent. That includes school details for paying fees.</p>
    <h3>12. Questions and complaints</h3>
    <p>Write to me at <a href="mailto:chrisinkla@gmail.com">chrisinkla@gmail.com</a>. If my answer doesn’t settle it, you can complain to Uganda’s Personal Data Protection Office at <a href="mailto:info@pdpo.go.ug">info@pdpo.go.ug</a>.</p>
    <h3>13. Changes</h3>
    <p>If I change this statement, I’ll update the date above, and tell current clients about anything important.</p>`,
};

{
  const box = document.createElement('dialog');
  box.className = 'send legal';
  box.setAttribute('aria-labelledby', 'legal-title');
  box.innerHTML = `
    <div class="legal-text" tabindex="0"></div>
    <button type="button" class="cta button legal-close">Close</button>`;
  document.body.append(box);
  const text = box.querySelector('.legal-text');

  const open = (name) => {
    text.innerHTML = LEGAL[name];
    if (!box.open) box.showModal();
    text.scrollTop = 0;
    text.focus();
  };

  box.querySelector('.legal-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (event) => event.target === box && box.close());
  document.querySelectorAll('[data-legal]').forEach((link) =>
    link.addEventListener('click', (event) => {
      event.preventDefault();
      open(link.dataset.legal);
    }),
  );
  // A shared link such as /chris/#privacy opens the box directly.
  const shared = location.hash.slice(1);
  if (Object.hasOwn(LEGAL, shared)) open(shared);
}
