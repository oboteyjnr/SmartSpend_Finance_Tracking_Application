import axios from 'axios';

const API_BASE = 'https://api.frankfurter.app';

export async function fetchExchangeRate(baseCurrency, targetCurrency) {
  if (baseCurrency === targetCurrency) {
    return { rate: 1, date: new Date().toISOString().slice(0, 10) };
  }

  const response = await axios.get(`${API_BASE}/latest`, {
    params: {
      from: baseCurrency,
      to: targetCurrency,
    },
    timeout: 10000,
  });

  const rate = response?.data?.rates?.[targetCurrency];

  if (!rate) {
    throw new Error('Exchange rate unavailable for selected pair.');
  }

  return {
    rate,
    date: response.data.date,
  };
}
