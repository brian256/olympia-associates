// Shows the sample pages as pictures, so there is no file to download.
{
  const box = document.getElementById('sample-pages');
  const text = document.getElementById('sample-text');
  const zoom = document.getElementById('sample-zoom');
  const tabs = [...document.querySelectorAll('[data-sample]')];

  const show = (name) => {
    const { title, pages, text: words } = SAMPLES[name];
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.sample === name));
    box.replaceChildren(
      ...pages.map((file, i) =>
        Object.assign(new Image(1240, 1754), {
          loading: i ? 'lazy' : 'eager',
          draggable: false,
          alt: `Sample ${title.toLowerCase()}, page ${i + 1} of ${pages.length}. The wording follows as text.`,
          src: file,
        }),
      ),
    );
    box.scrollLeft = 0;
    text.innerHTML = `<h2>Wording of the sample ${title.toLowerCase()}</h2>${words}`;
  };

  const fromHash = () => show(Object.hasOwn(SAMPLES, location.hash.slice(1)) ? location.hash.slice(1) : 'work-order');

  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      history.replaceState(null, '', `#${tab.dataset.sample}`);
      show(tab.dataset.sample);
    }),
  );
  zoom.addEventListener('click', () => {
    const bigger = box.classList.toggle('bigger');
    zoom.textContent = bigger ? 'Fit to screen' : 'Make it bigger';
  });
  box.addEventListener('contextmenu', (event) => event.preventDefault());
  addEventListener('hashchange', fromHash);
  fromHash();
}
