export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

export const CATEGORIES = [
  { id: 'eat', name: 'Ăn uống', icon: '🍽️', type: TRANSACTION_TYPES.EXPENSE },
  { id: 'transport', name: 'Di chuyển', icon: '🚗', type: TRANSACTION_TYPES.EXPENSE },
  { id: 'shopping', name: 'Mua sắm', icon: '🛍️', type: TRANSACTION_TYPES.EXPENSE },
  { id: 'salary', name: 'Lương', icon: '💰', type: TRANSACTION_TYPES.INCOME },
  { id: 'bonus', name: 'Thưởng', icon: '🎊', type: TRANSACTION_TYPES.INCOME },
  { id: 'other', name: 'Khác', icon: '✨', type: 'both' },
];

export const CATEGORY_MAP = CATEGORIES.reduce((acc, cat) => {
  acc[cat.id] = cat;
  return acc;
}, {});
