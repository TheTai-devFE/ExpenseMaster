import { CATEGORY_MAP, TRANSACTION_TYPES } from '../constants/categories';
import { formatDate } from './formatters';

/**
 * Export transactions to CSV file
 * @param {Array} transactions 
 */
export const exportToCSV = (transactions) => {
  if (transactions.length === 0) {
    alert('Không có dữ liệu để xuất!');
    return;
  }

  // Define headers
  const headers = ['Ngày', 'Loại', 'Danh mục', 'Số tiền', 'Ghi chú'];
  
  // Format rows
  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.type === TRANSACTION_TYPES.INCOME ? 'Thu nhập' : 'Chi tiêu',
    CATEGORY_MAP[t.category]?.name || 'Khác',
    t.amount,
    `"${t.note.replace(/"/g, '""')}"`, // Handle quotes in notes
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  // Add UTF-8 BOM for Excel to display Vietnamese characters correctly
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Create download link
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStr = new Date().toISOString().split('T')[0];
  
  link.setAttribute('href', url);
  link.setAttribute('download', `expense-report-${dateStr}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
