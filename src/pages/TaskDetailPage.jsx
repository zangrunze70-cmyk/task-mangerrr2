import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import { useTask } from "../hooks/useTask";

const priorityLabels = { high: "高", medium: "中", low: "低" };
const statusLabels = {
  pending: "待办",
  "in-progress": "进行中",
  completed: "已完成",
};

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, deleteTask } = useTask();
  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold mb-4">任务不存在</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            返回任务列表
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm("确定要删除这个任务吗？")) {
      deleteTask(task.id);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{task.title}</h1>
            <div className="flex space-x-3">
              <Link
                to={`/tasks/${task.id}/edit`}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                编辑
              </Link>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                删除
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <span className="text-sm text-gray-500">状态</span>
              <p className="font-medium">{statusLabels[task.status]}</p>
            </div>
            <div>
              <span className="text-sm text-gray-500">优先级</span>
              <p className="font-medium">{priorityLabels[task.priority]}</p>
            </div>
            <div>
              <span className="text-sm text-gray-500">分类</span>
              <p className="font-medium">{task.category || "未分类"}</p>
            </div>
          </div>

          <div className="mb-6">
            <span className="text-sm text-gray-500">截止日期</span>
            <p className="font-medium">
              {task.dueDate
                ? new Date(task.dueDate).toLocaleString("zh-CN")
                : "无"}
            </p>
          </div>

          {task.description && (
            <div className="mb-6">
              <span className="text-sm text-gray-500">描述</span>
              <p className="mt-1 whitespace-pre-wrap">{task.description}</p>
            </div>
          )}

          <div className="text-sm text-gray-500 border-t pt-4">
            <p>创建时间: {new Date(task.createdAt).toLocaleString("zh-CN")}</p>
            <p>最后更新: {new Date(task.updatedAt).toLocaleString("zh-CN")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
