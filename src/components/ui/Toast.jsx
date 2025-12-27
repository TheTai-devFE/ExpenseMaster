import { motion } from 'framer-motion';
import { CheckCircle, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, x: 20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border ${
        type === 'success' 
          ? 'bg-white border-emerald-100 text-emerald-800' 
          : 'bg-white border-rose-100 text-rose-800'
      }`}
    >
      {type === 'success' ? (
        <CheckCircle className="text-emerald-500" size={20} />
      ) : (
        <XCircle className="text-rose-500" size={20} />
      )}
      <span className="text-sm font-medium">{message}</span>
      <button 
        onClick={onClose}
        className="ml-2 p-1 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <X size={14} className="text-slate-400" />
      </button>
    </motion.div>
  );
};

export default Toast;
