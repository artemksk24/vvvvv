export const fields = [
  { id: 'candidates', label: 'Кандидатов за неделю', min: 0, max: 100, initial: 10, unit: 'чел.', unitLabel: 'человек' },
  { id: 'conversion', label: 'Доля выполнивших условия', min: 0, max: 100, initial: 40, unit: '%', unitLabel: 'проценты' },
  { id: 'reward', label: 'Вознаграждение за кандидата', min: 0, max: 100000, initial: 3000, unit: '₽', unitLabel: 'рубли' }
];

export function normalizeInput(raw, { min, max }) {
  const value = Number(raw);
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function estimateIncome(candidates, conversion, reward) {
  const [count, percent, payout] = [candidates, conversion, reward]
    .map((value, index) => normalizeInput(value, fields[index]));
  const qualified = (count * percent) / 100;
  const weekly = (count * percent * payout) / 100;
  return { qualified, weekly, monthly: weekly * 433 / 100 };
}

export const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0
});
