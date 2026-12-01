import { fields, normalizeInput, estimateIncome, rubles } from './config/income.mjs';

const menu = document.querySelector('.menu-button');
const header = menu.closest('header');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  header.classList.toggle('menu-open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
header.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 1151px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

const weeklyOutput = document.getElementById('weekly');
const monthlyOutput = document.getElementById('monthly');
const values = fields.map(({ initial }) => initial);

fields.forEach((field, index) => {
  const row = document.querySelector('[data-field="' + field.id + '"]');
  const number = row.querySelector('input[type="number"]');
  const range = row.querySelector('input[type="range"]');

  function update(raw) {
    const value = normalizeInput(raw, field);
    values[index] = value;
    range.value = value;
    const percent = 100 * (value - field.min) / (field.max - field.min);
    range.style.setProperty('--progress', percent + '%');
    const { weekly, monthly } = estimateIncome(...values);
    weeklyOutput.value = rubles.format(weekly);
    monthlyOutput.value = rubles.format(monthly);
  }

  number.addEventListener('input', () => update(number.value));
  number.addEventListener('change', () => { number.value = values[index]; });
  number.addEventListener('blur', () => { number.value = values[index]; });
  range.addEventListener('input', () => {
    update(range.value);
    number.value = values[index];
  });
});
