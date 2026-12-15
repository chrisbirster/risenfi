function field(name, label, value, unit, min = 0) {
  const currency = unit === '$';
  return `<label class="calc-field">
    <span>${label}</span>
    <span class="calc-box">
      ${currency ? '<span>$</span>' : ''}
      <input type="number" name="${name}" required min="${min}" max="${currency ? 1000000 : 744}"
        step="0.01" inputmode="decimal" value="${value}" autocomplete="off">
      ${currency ? '' : '<span aria-hidden="true">hrs</span>'}
    </span>
  </label>`;
}

function calculator({ id, title, intro, fields, tip }) {
  return `<section id="${id}" class="calc-pane" aria-labelledby="${id}-title">
    <form autocomplete="off">
      <h2 id="${id}-title">${title}</h2>
      <p>${intro}</p>
      ${fields}
      <button type="reset">Reset example</button>
    </form>
    <div class="calc-sheet">
      <div role="status" aria-atomic="true">
        <noscript>Enable JavaScript to calculate your results.</noscript>
        <p class="calc-error" hidden></p>
        <div class="calc-result" hidden>
          <p class="calc-kicker"></p>
          <p class="calc-value"></p>
          <dl></dl>
        </div>
      </div>
      <p class="calc-note">${tip}</p>
    </div>
  </section>`;
}

export const toolsPage = `
<link rel="stylesheet" href="/tools.css">
<div class="wrap calculators">
  <h1>Is it worth your time?</h1>
  <p class="calc-intro">Try the examples or plug in your numbers. Everything stays in this tab.</p>
  <nav class="calc-nav" aria-label="Calculators">
    <a href="#fridays">Buy back Fridays</a>
    <a href="#hourly">Real hourly rate</a>
  </nav>
  ${calculator({
    id: 'fridays',
    title: 'The four-day week',
    intro: 'Imagine swapping Fridays at the office for a few tutoring gigs. How much time would you actually get back?',
    fields: [
      field('current', 'Monthly take-home pay now', 3400, '$'),
      field('reduced', 'Monthly take-home on fewer days', 2800, '$'),
      field('freed', 'Hours off per month', 32, 'hrs'),
      field('net', 'Pay per gig after costs and taxes', 50, '$', 0.01),
      field('perGig', 'Hours per gig including prep and travel', 1.5, 'hrs', 0.01)
    ].join(''),
    tip: 'This assumes you can book enough gigs. Check how a shorter week changes your benefits before you make the switch.'
  })}
  ${calculator({
    id: 'hourly',
    title: 'The side gig reality check',
    intro: 'A $500 order sounds great. What happens when you count every revision, supply run and late-night email?',
    fields: [
      field('price', 'What the customer pays', 500, '$'),
      field('costs', 'Materials, shipping and other costs', 260, '$'),
      field('work', 'Hours doing the work', 15, 'hrs', 0.01),
      field('hidden', 'Extra hours on admin, travel and sales', 15, 'hrs')
    ].join(''),
    tip: 'Count each hour once. Include your share of equipment and software costs. The result is before income taxes.'
  })}
</div>
<script type="module" src="/tools.js"></script>`;
