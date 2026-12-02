export function formatInr(amountInRupees) {
  const rupees = Number(amountInRupees) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rupees);
}
