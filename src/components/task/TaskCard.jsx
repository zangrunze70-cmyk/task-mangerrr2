import { Link } from "react-router-dom";

const priorityColors = {
  high: "text-red-600 bg-red-100",
  medium: "text-yellow-600 bg-yellow-100",
  low: "text-green-600 bg-green-100",
};

const statusColors = {
  pending: "text-gray-600 bg-gray-100",
  "in-progress": "text-blue-600 bg-blue-100",
  completed: "text-green-600 bg-green-100",
};

const statusLabels = {
  pending: "待办",
  "in-progress": "进行中",
  completed: "已完成",
};

export default function TaskCard({
  task,
  onDelete,
  onToggleStatus,
  isSelected,
  onToggleSelect,
}) {
  if (!task || typeof task !== "object") {
    return null;
  }

  const status = task.status || "pending";
  const priority = task.priority || "medium";
  const category = task.category || "";
  const formattedDueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("zh-CN")
    : "无截止日期";
  const isCompleted = status === "completed";

  const handleDelete = () => {
    if (onDelete) onDelete(task.id);
  };

  const handleToggleStatus = () => {
    if (onToggleStatus) onToggleStatus(task.id);
  };

  const handleToggleSelect = (e) => {
    if (onToggleSelect) onToggleSelect(task.id, e.target.checked);
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow relative">
      <div className="absolute top-3 left-3 z-10">
        <input
          type="checkbox"
          checked={isSelected || false}
          onChange={handleToggleSelect}
          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
        />
      </div>

      <div className="ml-7 flex items-start gap-3">
        <button
          onClick={handleToggleStatus}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            isCompleted
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 hover:border-green-400"
          }`}
        >
          {isCompleted && (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <Link to={`/tasks/${task.id}`} className="flex-1 min-w-0">
              <h3
                className={`text-lg font-semibold hover:text-blue-600 break-words pr-2 ${
                  isCompleted ? "text-gray-400 line-through" : "text-gray-800"
                }`}
              >
                {task.title || "无标题"}
              </h3>
            </Link>
            <div className="flex space-x-2 flex-shrink-0">
              <Link
                to={`/tasks/${task.id}/edit`}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                编辑
              </Link>
              <button
                onClick={handleDelete}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                删除
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-2">
            <span
              className={`px-2 py-1 text-xs rounded-full ${statusColors[status]}`}
            >
              {statusLabels[status]}
            </span>
            <span
              className={`px-2 py-1 text-xs rounded-full ${priorityColors[priority]}`}
            >
              {priority === "high" ? "高" : priority === "medium" ? "中" : "低"}
              优先级
            </span>
            {category && (
              <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-600">
                {category}
              </span>
            )}
          </div>

          <div className="mt-3 text-xs text-gray-500">
            截止日期: {formattedDueDate}
          </div>
        </div>
      </div>
    </div>
  );
}
