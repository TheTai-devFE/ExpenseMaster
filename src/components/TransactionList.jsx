import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check, CreditCard, Edit2, MessageSquare, Tag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, CATEGORY_MAP, TRANSACTION_TYPES } from '../constants/categories';
import { formatCurrency, formatDate } from '../utils/formatters';
import Modal from './ui/Modal';

const TransactionItem = ({ transaction, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editedTx, setEditedTx] = useState({ ...transaction });

  const category = CATEGORY_MAP[transaction.category] || CATEGORY_MAP['other'];
  const isIncome = transaction.type === TRANSACTION_TYPES.INCOME;

  const handleUpdate = () => {
    onUpdate({ ...editedTx, amount: Number(editedTx.amount) });
    setIsEditing(false);
  };

  const filteredCategories = CATEGORIES.filter(
    (cat) => cat.type === editedTx.type || cat.type === 'both'
  );

  if (isEditing) {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-blue-50/50 p-6 border-2 border-blue-100 rounded-2xl shadow-inner space-y-4"
      >
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-blue-800 flex items-center gap-2">
            <Edit2 size={16} /> Chỉnh sửa giao dịch
          </h4>
          <span className="text-xs font-mono text-blue-400 bg-white px-2 py-1 rounded">ID: {transaction.id.slice(0, 8)}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Số tiền</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="number"
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                value={editedTx.amount}
                onChange={(e) => setEditedTx({ ...editedTx, amount: e.target.value })}
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Danh mục</label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <select
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer"
                value={editedTx.category}
                onChange={(e) => setEditedTx({ ...editedTx, category: e.target.value })}
              >
                {filteredCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Ngày tháng</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={editedTx.date}
                onChange={(e) => setEditedTx({ ...editedTx, date: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Ghi chú</label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={editedTx.note}
                onChange={(e) => setEditedTx({ ...editedTx, note: e.target.value })}
                placeholder="Ghi chú..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button 
            onClick={() => {
              setIsEditing(false);
              setEditedTx({ ...transaction });
            }} 
            className="px-4 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-100 rounded-xl flex items-center gap-2 transition-colors"
          >
            <X size={16} /> Hủy
          </button>
          <button 
            onClick={handleUpdate} 
            className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 flex items-center gap-2 transition-all active:scale-95"
          >
            <Check size={16} /> Cập nhật
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        layout
        className="bg-white p-4 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all group relative overflow-hidden"
      >
        {/* Accent strip */}
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${isIncome ? 'bg-emerald-500' : 'bg-rose-500'}`} />

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 flex items-center justify-center rounded-xl text-2xl ${isIncome ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
              {category.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800">{category.name}</span>
                <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{formatDate(transaction.date)}</span>
              </div>
              <p className="text-sm text-slate-500 line-clamp-1">{transaction.note || '(Không có ghi chú)'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className={`font-black text-lg ${isIncome ? 'text-emerald-600' : 'text-rose-600'}`}>
                {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
              </p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                {isIncome ? 'Thu nhập' : 'Chi tiêu'}
              </p>
            </div>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setIsEditing(true)}
                className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                title="Chỉnh sửa"
              >
                <Edit2 size={18} />
              </button>
              <button 
                onClick={() => setIsDeleteModalOpen(true)}
                className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                title="Xóa"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <Modal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => onDelete(transaction.id)}
        title="Xóa giao dịch?"
        message={`Bạn có chắc chắn muốn xóa giao dịch "${category.name}" trị giá ${formatCurrency(transaction.amount)} không? Hành động này không thể hoàn tác.`}
        confirmText="Xác nhận xóa"
      />
    </>
  );
};

const TransactionList = ({ transactions, onDelete, onUpdate }) => {
  if (transactions.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-slate-100"
      >
        <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-300">
          <Tag size={32} />
        </div>
        <p className="text-slate-400 font-medium">Không tìm thấy giao dịch nào</p>
        <p className="text-xs text-slate-300 mt-1">Thử thay đổi bộ lọc hoặc thêm giao dịch mới</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {transactions.map((transaction) => (
          <motion.div
            key={transaction.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -20, filter: 'blur(10px)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            layout
          >
            <TransactionItem 
              transaction={transaction} 
              onDelete={onDelete} 
              onUpdate={onUpdate}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TransactionList;
