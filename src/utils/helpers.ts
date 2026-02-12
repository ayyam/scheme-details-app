const hasIntlDate = (): boolean =>
  typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function';
const hasIntlNumber = (): boolean =>
  typeof Intl !== 'undefined' && typeof Intl.NumberFormat === 'function';

export const formatCurrency = (amount: number): string => {
  if (hasIntlNumber()) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount).replace(/^(\D+)/, '₹');
  }
  return `₹${Math.round(amount).toLocaleString()}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  if (hasIntlDate()) {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  }
  return date.toISOString().slice(0, 10);
};

export const formatPercentage = (value: number | string): string => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
};

export const calculateSIPReturns = (
  monthlyAmount: number,
  years: number,
  annualReturn: number = 12
): { invested: number; returns: number; total: number } => {
  const months = years * 12;
  const monthlyRate = annualReturn / 100 / 12;
  
  const futureValue = monthlyAmount * 
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * 
    (1 + monthlyRate);
  
  const invested = monthlyAmount * months;
  const returns = futureValue - invested;
  
  return {
    invested: Math.round(invested),
    returns: Math.round(returns),
    total: Math.round(futureValue)
  };
};

export const calculateLumpsumReturns = (
  amount: number,
  years: number,
  annualReturn: number = 12
): { invested: number; returns: number; total: number } => {
  const futureValue = amount * Math.pow(1 + annualReturn / 100, years);
  const returns = futureValue - amount;
  
  return {
    invested: amount,
    returns: Math.round(returns),
    total: Math.round(futureValue)
  };
};
