import { AnimatePresence } from 'framer-motion';
import { Download, LayoutDashboard } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import FilterBar from './components/FilterBar';
import Summary from './components/Summary';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Toast from './components/ui/Toast';
import { TRANSACTION_TYPES } from './constants/categories';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportToCSV } from './utils/csvExport';

function App() {
  // Persistence
  const [transactions, setTransactions] = useLocalStorage('transactions', []);
  
  // Toast State
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  // Filtering State
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    category: 'all',
    type: 'all',
    search: '',
  });

  // Financial Stats
  const stats = useMemo(() => {
    return transactions.reduce(
      (acc, t) => {
        const amount = Number(t.amount);
        if (t.type === TRANSACTION_TYPES.INCOME) {
          acc.income += amount;
        } else {
          acc.expense += amount;
        }
        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [transactions]);

  // --- CRUD Operations ---
  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      { ...transaction, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ...prev,
    ]);
    showToast('Đã thêm giao dịch mới thành công!');
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('Xóa giao dịch thành công!', 'success');
  };

  const updateTransaction = (updatedTx) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
    showToast('Cập nhật giao dịch thành công!');
  };

  // --- Filtering Logic ---
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchType = filters.type === 'all' || t.type === filters.type;
      const matchCategory = filters.category === 'all' || t.category === filters.category;
      const matchSearch = t.note.toLowerCase().includes(filters.search.toLowerCase());
      
      const date = new Date(t.date);
      const matchDateFrom = !filters.dateFrom || date >= new Date(filters.dateFrom);
      const matchDateTo = !filters.dateTo || date <= new Date(filters.dateTo);
      
      return matchType && matchCategory && matchSearch && matchDateFrom && matchDateTo;
    });
  }, [transactions, filters]);

  const handleExportCSV = () => {
    exportToCSV(filteredTransactions);
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] pb-24">
      {/* Notifications */}
      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </AnimatePresence>

      {/* Modern Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-40 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">ExpenseMaster</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Smart Management</p>
            </div>
          </div>
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2.5 px-5 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all text-sm font-bold shadow-xl shadow-slate-200 active:scale-95"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Xuất báo cáo CSV</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Dynamic Financial Cards */}
        <Summary stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-lg font-black text-slate-800 uppercase tracking-wide italic">Giao dịch mới</h2>
              </div>
              <TransactionForm onSubmit={addTransaction} />
            </div>
          </div>

          {/* Right Column: History & Filtering */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col gap-8">
              <div className="flex items-end justify-between px-2">
                <div>
                  <h2 className="text-lg font-black text-slate-800 uppercase tracking-wide italic leading-none">Lịch sử giao dịch</h2>
                  <p className="text-sm text-slate-400 mt-1">Dữ liệu được cập nhật thời gian thực</p>
                </div>
                <div className="bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
                   <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{filteredTransactions.length} items</span>
                </div>
              </div>
              
              <FilterBar filters={filters} setFilters={setFilters} />
              
              <TransactionList 
                transactions={filteredTransactions} 
                onDelete={deleteTransaction}
                onUpdate={updateTransaction}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
