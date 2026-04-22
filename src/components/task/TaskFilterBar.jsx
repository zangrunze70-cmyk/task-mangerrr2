import { useTask } from "../../hooks/useTask";

export default function TaskFilterBar({
  filter,
  onFilterChange,
  sortBy,
  sortOrder,
  onSortChange,
}) {
  const { categories } = useTask();

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6 space-y-4">
      <input
        type="text"
        placeholder="搜索任务..."
        value={filter.search}
        onChange={(e) => onFilterChange({ search: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <select
          value={filter.status}
          onChange={(e) => onFilterChange({ status: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="all">全部状态</option>
          <option value="pending">待办</option>
          <option value="in-progress">进行中</option>
          <option value="completed">已完成</option>
        </select>

        <select
          value={filter.priority}
          onChange={(e) => onFilterChange({ priority: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="all">全部优先级</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>

        <select
          value={filter.category}
          onChange={(e) => onFilterChange({ category: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="all">全部分类</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={filter.dateRange}
          onChange={(e) => onFilterChange({ dateRange: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="all">所有日期</option>
          <option value="today">今天</option>
          <option value="week">本周内</option>
          <option value="month">本月内</option>
          <option value="overdue">已逾期</option>
        </select>
      </div>

      <div className="flex items-center space-x-4">
        <label className="text-sm text-gray-600">排序:</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value, sortOrder)}
          className="px-3 py-1 border border-gray-300 rounded-md text-sm"
        >
          <option value="createdAt">创建时间</option>
          <option value="dueDate">截止日期</option>
          <option value="priority">优先级</option>
          <option value="title">标题</option>
        </select>
        <button
          onClick={() =>
            onSortChange(sortBy, sortOrder === "asc" ? "desc" : "asc")
          }
          className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
        >
          {sortOrder === "asc" ? "↑ 升序" : "↓ 降序"}
        </button>
      </div>
    </div>
  );
}
