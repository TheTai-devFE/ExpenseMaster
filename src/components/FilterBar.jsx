import { ChevronDown, ChevronUp, Filter, Search } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, TRANSACTION_TYPES } from '../constants/categories';

const FilterBar = ({ filters, setFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const resetFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      category: 'all',
      type: 'all',
      search: '',
    });
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-4">
      {/* Top Search & Filter Toggle */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Tìm kiếm theo ghi chú..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
            isExpanded ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <Filter size={18} />
          <span className="hidden sm:inline">Bộ lọc</span>
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Loại</label>
            <select
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            >
              <option value="all">Tất cả</option>
              <option value={TRANSACTION_TYPES.EXPENSE}>Chi tiêu</option>
              <option value={TRANSACTION_TYPES.INCOME}>Thu nhập</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Danh mục</label>
            <select
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="all">Tất cả danh mục</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Từ ngày</label>
            <input
              type="date"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
              value={filters.dateFrom}
              onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Đến ngày</label>
            <input
              type="date"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
              value={filters.dateTo}
              onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
            <button
              onClick={resetFilters}
              className="text-sm text-blue-600 hover:underline"
            >
              Thiết lập lại bộ lọc
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
