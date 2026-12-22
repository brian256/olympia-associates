{
  const KEY = 'chris-intake-answers';
  const MAX_PROPERTIES = 12;
  const forChris = new URLSearchParams(location.search).get('for') === 'chris';
  const el = (id) => document.getElementById(id);
  const partsBox = el('intake-parts');

  const make = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  const newRef = () => {
    const day = new Date();
    const two = (n) => String(n).padStart(2, '0');
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const tail = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
    return `CM-${two(day.getFullYear() % 100)}${two(day.getMonth() + 1)}${two(day.getDate())}-${tail}`;
  };
  const fresh = () => ({ ref: newRef(), properties: 1, values: {} });

  const load = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return saved?.ref && saved.values ? saved : fresh();
    } catch {
      return fresh();
    }
  };
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      el('intake-saved').textContent = 'Your browser can’t save these answers, so finish in one go.';
    }
  };

  let state = load();
  const valueOf = (id) => state.values[id] ?? '';
  const setValue = (id, value) => {
    state.values[id] = value;
    save();
  };

  const visibleParts = () =>
    INTAKE.parts.filter((part) => (!part.chris || forChris) && (!part.needs || [valueOf('jobs')].flat().includes(part.needs)));

  // Property questions are repeated, so their ids carry the property number.
  const TYPES = { fields: 'field', long: 'long', choices: 'choice', checks: 'check' };
  const questionsOf = (source, prefix = '') =>
    Object.entries(source)
      .filter(([key]) => TYPES[key])
      .flatMap(([key, list]) => list.map(([id, label, extra]) => ({ type: TYPES[key], id: prefix + id, label, extra })));
  const propertyQuestions = (n) => questionsOf(INTAKE.property, `p${n}-`);
  const propertyNumbers = () => Array.from({ length: state.properties }, (_, i) => i + 1);

  const writeIn = ({ type, id, label, extra = '' }) => {
    const input = make(type === 'long' ? 'textarea' : 'input', { id: `i-${id}`, className: type === 'long' ? 'textarea' : 'field', placeholder: extra, value: valueOf(id) });
    if (type === 'long') input.rows = 3;
    input.addEventListener('input', () => setValue(id, input.value));
    return make('div', { className: type === 'long' ? 'pair intake-wide' : 'pair' }, make('label', { className: 'label', htmlFor: input.id, textContent: label }), input);
  };

  const options = ({ type, id, label, extra }, title) => {
    const many = type === 'check';
    const chosen = () => [valueOf(id)].flat().filter(Boolean);
    const row = make('div', { className: 'intake-options' });
    const paint = () => [...row.children].forEach((b) => b.setAttribute('aria-pressed', chosen().includes(b.textContent)));
    extra.forEach((option) => {
      const button = make('button', { type: 'button', className: 'intake-option', textContent: option });
      button.addEventListener('click', () => {
        const on = chosen().includes(option);
        if (many) setValue(id, extra.filter((o) => (o === option ? !on : chosen().includes(o))));
        else setValue(id, on ? '' : option);
        paint();
        if (id === 'jobs') render('jobs', option);
      });
      row.append(button);
    });
    paint();
    row.dataset.id = id;
    const hint = many && label ? ' (tick any)' : '';
    const group = make('fieldset', { className: 'intake-group' }, row);
    if (label) group.prepend(make('legend', { className: 'label', textContent: label + hint }));
    else group.setAttribute('aria-label', title);
    return group;
  };

  const questionNodes = (questions, title) => {
    const nodes = [];
    const fields = make('div', { className: 'intake-fields' });
    questions.forEach((q) => {
      if (q.type === 'field') {
        fields.append(writeIn(q));
        if (!nodes.includes(fields)) nodes.push(fields);
      } else nodes.push(q.type === 'long' ? writeIn(q) : options(q, title));
    });
    return nodes;
  };

  const propertyNodes = () => {
    const step = (by, text, label) => {
      const button = make('button', { type: 'button', className: 'intake-step', id: `intake-${by > 0 ? 'more' : 'fewer'}`, textContent: text, ariaLabel: label });
      button.disabled = by > 0 ? state.properties >= MAX_PROPERTIES : state.properties <= 1;
      button.addEventListener('click', () => {
        state.properties += by;
        save();
        render();
        (el(button.id).disabled ? el(by > 0 ? 'intake-fewer' : 'intake-more') : el(button.id)).focus();
      });
      return button;
    };
    const counter = make(
      'div',
      { className: 'intake-count' },
      make('span', { className: 'label', textContent: 'How many properties?' }),
      step(-1, '−', 'One property fewer'),
      make('output', { textContent: state.properties }),
      step(1, '+', 'One property more'),
    );
    const cards = propertyNumbers().map((n) => {
      const title = state.properties > 1 ? `Property ${n}` : 'Your property';
      return make('div', { className: 'intake-card' }, make('h3', { textContent: title }), ...questionNodes(propertyQuestions(n), title));
    });
    return [counter, ...cards];
  };

  // Redrawing replaces the buttons, so focus goes back to the one just pressed.
  const render = (focusId, focusText) => {
    el('intake-ref').textContent = state.ref;
    partsBox.replaceChildren(
      ...visibleParts().map((part, i) =>
        make(
          'section',
          { className: part.chris ? 'intake-part intake-chris' : 'intake-part' },
          make('h2', { textContent: `${i + 1}. ${part.title}` }),
          ...(part.note ? [make('p', { className: 'plain', textContent: part.note })] : []),
          ...(part.properties ? propertyNodes() : questionNodes(questionsOf(part), part.title)),
        ),
      ),
    );
    if (focusId) {
      [...partsBox.querySelectorAll(`[data-id="${focusId}"] button`)].find((b) => b.textContent === focusText)?.focus();
    }
  };

  const answersTo = (questions) =>
    questions
      .map(({ id, label, extra, type }) => {
        const value = [valueOf(id)].flat().join('; ').trim();
        const text = label || 'Help with';
        return value && `${text}${/[?]$/.test(text) ? '' : ':'} ${value}`;
      })
      .filter(Boolean);

  const summary = () => {
    const blocks = visibleParts().flatMap((part) => {
      if (!part.properties) return [[part.title, answersTo(questionsOf(part))]];
      return propertyNumbers().map((n) => [`Property ${n}`, answersTo(propertyQuestions(n))]);
    });
    return blocks.filter(([, lines]) => lines.length).map(([title, lines]) => [title.toUpperCase(), ...lines].join('\n'));
  };

  el('intake-send').addEventListener('click', () => {
    const missing = ['name', 'reach'].find((id) => !valueOf(id).trim());
    if (missing) {
      el('intake-status').textContent = 'Please add your name and a way to reach you first.';
      el(`i-${missing}`).focus();
      return;
    }
    el('intake-status').textContent = '';
    const title = `Intake form ${state.ref}`;
    sendDialog({ ...CHRIS, subject: `${title}: ${valueOf('name').trim()}`, text: [title, ...summary()].join('\n\n') });
  });

  el('intake-print').addEventListener('click', () => print());

  // Blank sheet: every client part, one property, no answers. The saved copy is untouched.
  el('intake-blank').addEventListener('click', () => {
    const kept = state;
    state = { ref: '____________', properties: 1, values: { jobs: INTAKE.parts.map((p) => p.needs).filter(Boolean) } };
    render();
    partsBox.querySelectorAll('[data-id="jobs"] button').forEach((b) => b.setAttribute('aria-pressed', false));
    addEventListener('afterprint', () => { state = kept; render(); }, { once: true });
    print();
  });

  el('intake-clear').addEventListener('click', () => {
    if (!confirm('Clear every answer on this form? This can’t be undone.')) return;
    localStorage.removeItem(KEY);
    state = fresh();
    render();
    scrollTo(0, 0);
  });

  if (forChris) el('intake-who').textContent = 'Chris’s copy: it includes the checks and the summary for the work order or agreement.';
  render();
}
