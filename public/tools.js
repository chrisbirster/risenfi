const hundredths = value => Math.round(value * 100);
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const dollars = amount => money.format(amount).replace(/\.00$/, '');
const hours = count => number.format(count) + (count === 1 ? ' hour' : ' hours');

// Integers prevent small floating-point errors from adding a whole extra gig.
export function fridays({ current, reduced, freed, net, perGig }) {
  const gap = Math.max(hundredths(current) - hundredths(reduced), 0);
  const jobs = Math.ceil(gap / hundredths(net));
  const booked = jobs * hundredths(perGig);
  return {
    gap: gap / 100,
    jobs,
    earnings: jobs * hundredths(net) / 100,
    booked: booked / 100,
    balance: (hundredths(freed) - booked) / 100
  };
}

export function hourly({ price, costs, work, hidden }) {
  const profit = hundredths(price) - hundredths(costs);
  const total = hundredths(work) + hundredths(hidden);
  return { total: total / 100, profit: profit / 100, rate: profit / total };
}

function report(id, input) {
  if (id === 'fridays') {
    const { gap, jobs, earnings, booked, balance } = fridays(input);
    return {
      label: balance < 0 ? 'Extra work this month' : 'Time back this month',
      value: hours(Math.abs(balance)),
      rows: [
        ['Monthly pay gap', dollars(gap)],
        ['Whole gigs needed', number.format(jobs)],
        ['Take-home from gigs', dollars(earnings)],
        ['Time spent on gigs', hours(booked)],
        ['Hours off minus gig time', number.format(input.freed) + ' − ' + number.format(booked)]
      ]
    };
  }
  const { total, profit, rate } = hourly(input);
  return {
    label: rate < 0 ? 'Loss per hour' : 'Earnings per hour',
    value: rate !== 0 && Math.abs(rate) < 0.01 ? 'Under $0.01' : dollars(Math.abs(rate)),
    rows: [
      ['Revenue less costs', dollars(input.price) + ' − ' + dollars(input.costs)],
      ['Profit before tax', dollars(profit)],
      ['Work plus extra time', number.format(input.work) + ' + ' + number.format(input.hidden)],
      ['Total time', hours(total)],
      ['Profit divided by hours', dollars(profit) + ' ÷ ' + number.format(total)]
    ]
  };
}

function setup(pane) {
  const form = pane.querySelector('form');
  const fields = [...form.querySelectorAll('input')];
  const error = pane.querySelector('.calc-error');
  const result = pane.querySelector('.calc-result');

  function update() {
    const invalid = fields.find(field => !field.validity.valid || !Number.isFinite(field.valueAsNumber));
    error.hidden = !invalid;
    result.hidden = !!invalid;
    if (invalid) {
      error.textContent = invalid.labels[0].firstElementChild.textContent + ' — ' + invalid.validationMessage;
      return;
    }
    const input = Object.fromEntries(fields.map(field => [field.name, field.valueAsNumber]));
    const { label, value, rows } = report(pane.id, input);
    result.querySelector('.calc-kicker').textContent = label;
    const headline = result.querySelector('.calc-value');
    headline.textContent = value;
    headline.classList.toggle('calc-large-number', value.length > 11);
    const list = result.querySelector('dl');
    list.replaceChildren();
    for (const [title, metric] of rows) {
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = title;
      dd.textContent = metric;
      list.append(dt, dd);
    }
  }
  form.addEventListener('input', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  form.addEventListener('submit', event => event.preventDefault());
  update();
}

if (typeof document !== 'undefined') {
  const panes = document.querySelectorAll('.calc-pane');
  function selectCalculator() {
    const id = location.hash === '#hourly' ? 'hourly' : 'fridays';
    panes.forEach(pane => { pane.hidden = pane.id !== id; });
    document.querySelectorAll('.calc-nav a').forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  panes.forEach(setup);
  selectCalculator();
  window.addEventListener('hashchange', selectCalculator);
}
