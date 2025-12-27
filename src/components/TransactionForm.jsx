import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, TRANSACTION_TYPES } from '../constants/categories';
import { getCurrentDate } from '../utils/formatters';

const TransactionForm = ({ onSubmit }) => {
  const initialForm = {
    amount: '',
    type: TRANSACTION_TYPES.EXPENSE,
    category: 'eat',
    note: '',
    date: getCurrentDate(),
  };

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate Input
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Vui lòng nhập số tiền hợp lệ (> 0)');
      return;
    }

    if (!form.date) {
      setError('Vui lòng chọn ngày giao dịch');
      return;
    }

    // Submit
    onSubmit({
      ...form,
      amount: Number(form.amount),
    });

    // Feedback
    setIsSuccess(true);
    setForm(initialForm);
    
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const filteredCategories = CATEGORIES.filter(
    (cat) => cat.type === form.type || cat.type === 'both'
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
      {error && (
        <div className="p-3 text-sm text-rose-600 bg-rose-50 rounded-lg border border-rose-100">
          {error}
        </div>
      )}
      
      {isSuccess && (
        <div className="p-3 text-sm text-emerald-600 bg-emerald-50 rounded-lg border border-emerald-100">
          Thêm giao dịch thành công!
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Số tiền</label>
        <input
          type="number"
          placeholder="0"
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-semibold text-lg"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Loại</label>
          <select
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value, category: e.target.value === TRANSACTION_TYPES.INCOME ? 'salary' : 'eat' })}
          >
            <option value={TRANSACTION_TYPES.EXPENSE}>Chi tiêu</option>
            <option value={TRANSACTION_TYPES.INCOME}>Thu nhập</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Danh mục</label>
          <select
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {filteredCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Ngày</label>
        <input
          type="date"
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Ghi chú (tùy chọn)</label>
        <textarea
          rows="2"
          placeholder="Ăn trưa, Freelance..."
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
      >
        <PlusCircle size={20} />
        Thêm giao dịch
      </button>
    </form>
  );
};

export default TransactionForm;
