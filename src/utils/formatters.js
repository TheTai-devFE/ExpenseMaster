/**
 * Format number to Vietnamese Currency (VND)
 * @param {number} amount 
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

/**
 * Format date to a readable string
 * @param {string | Date} dateStr 
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
};

/**
 * Get current date in YYYY-MM-DD format for input[type="date"]
 */
export const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};
