import { motion } from 'framer-motion';
import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const Summary = ({ stats }) => {
  const { income, expense, balance } = stats;

  const cards = [
    {
      title: 'Số dư hiện tại',
      amount: balance,
      icon: <Wallet className="text-blue-600" size={24} />,
      bgColor: 'bg-blue-50',
      textColor: balance >= 0 ? 'text-emerald-600' : 'text-rose-600',
    },
    {
      title: 'Tổng thu nhập',
      amount: income,
      icon: <ArrowUpCircle className="text-emerald-600" size={24} />,
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      title: 'Tổng chi tiêu',
      amount: expense,
      icon: <ArrowDownCircle className="text-rose-600" size={24} />,
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4"
        >
          <div className={`p-3 rounded-xl ${card.bgColor}`}>
            {card.icon}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <p className={`text-xl font-bold ${card.textColor}`}>
              {formatCurrency(card.amount)}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Summary;
