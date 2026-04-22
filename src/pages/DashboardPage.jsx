import { useState, useCallback, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import TaskCard from "../components/task/TaskCard";
import TaskFilterBar from "../components/task/TaskFilterBar";
import BatchActionBar from "../components/task/BatchActionBar";
import { useTask } from "../hooks/useTask";
import { useDebounce } from "../hooks/useDebounce";
import { useTaskFilter } from "../hooks/useTaskFilter";

export default function DashboardPage() {
  const {
    tasks,
    selectedTaskIds,
    deleteTask,
    updateTask,
    batchUpdateTasks,
    batchDeleteTasks,
    toggleSelectTask,
    selectAllTasks,
    clearSelection,
  } = useTask();

  const [filter, setFilter] = useState({
    status: "all",
    priority: "all",
    category: "all",
    search: "",
    dateRange: "all",
  });
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const debouncedSearch = useDebounce(filter.search, 300);
  const effectiveFilter = useMemo(
    () => ({
      ...filter,
      search: debouncedSearch,
    }),
    [filter, debouncedSearch],
  );

  const filteredTasks = useTaskFilter(
    tasks,
    effectiveFilter,
    sortBy,
    sortOrder,
  );

  const handleResetFilter = useCallback(() => {
    setFilter({
      status: "all",
      priority: "all",
      category: "all",
      search: "",
      dateRange: "all",
    });
  }, []);

  const isAllSelected = useMemo(() => {
    return (
      filteredTasks.length > 0 &&
      filteredTasks.every((t) => selectedTaskIds.includes(t.id))
    );
  }, [filteredTasks, selectedTaskIds]);

  const handleSelectAll = useCallback(
    (e) => {
      if (e.target.checked) {
        selectAllTasks(filteredTasks.map((t) => t.id));
      } else {
        clearSelection();
      }
    },
    [filteredTasks, selectAllTasks, clearSelection],
  );

  const handleBatchMarkStatus = useCallback(
    (status) => {
      batchUpdateTasks(selectedTaskIds, { status });
    },
    [selectedTaskIds, batchUpdateTasks],
  );

  const handleBatchDelete = useCallback(() => {
    if (
      window.confirm(`确定要删除选中的 ${selectedTaskIds.length} 项任务吗？`)
    ) {
      batchDeleteTasks(selectedTaskIds);
    }
  }, [selectedTaskIds, batchDeleteTasks]);

  const handleDelete = useCallback(
    (id) => {
      if (window.confirm("确定要删除这个任务吗？")) {
        deleteTask(id);
      }
    },
    [deleteTask],
  );

  const handleToggleStatus = useCallback(
    (taskId) => {
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        const newStatus = task.status === "completed" ? "pending" : "completed";
        updateTask(taskId, { status: newStatus });
      }
    },
    [tasks, updateTask],
  );

  const handleFilterChange = useCallback((updates) => {
    setFilter((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleSortChange = useCallback((newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">我的任务</h1>
          <div className="flex gap-2">
            <button
              onClick={handleResetFilter}
              className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              清除过滤
            </button>
            <Link
              to="/tasks/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              + 新建任务
            </Link>
          </div>
        </div>

        <TaskFilterBar
          filter={filter}
          onFilterChange={handleFilterChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
        />

        <BatchActionBar
          selectedCount={selectedTaskIds.length}
          onClear={clearSelection}
          onMarkAsStatus={handleBatchMarkStatus}
          onDelete={handleBatchDelete}
        />

        {filteredTasks.length > 0 && (
          <div className="mb-3 flex items-center">
            <label className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <span>全选当前列表 ({filteredTasks.length} 项)</span>
            </label>
          </div>
        )}

        {filteredTasks.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg mb-4">没有符合条件的任务</p>
            <button
              onClick={handleResetFilter}
              className="text-blue-600 hover:underline"
            >
              清除所有过滤条件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
                isSelected={selectedTaskIds.includes(task.id)}
                onToggleSelect={toggleSelectTask}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
