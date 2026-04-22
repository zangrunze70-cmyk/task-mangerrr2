import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTask } from "../../hooks/useTask";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorMessage from "../common/ErrorMessage";

// 校验规则
const validateField = (name, value) => {
  switch (name) {
    case "title":
      if (!value.trim()) return "任务标题不能为空";
      if (value.length > 100) return "标题不能超过100个字符";
      return "";
    default:
      return "";
  }
};

export default function TaskForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addTask, updateTask, getTaskById } = useTask();

  const isEditMode = Boolean(id);
  const existingTask = isEditMode ? getTaskById(id) : null;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    category: "",
    dueDate: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (existingTask) {
      setFormData({
        title: existingTask.title || "",
        description: existingTask.description || "",
        status: existingTask.status || "pending",
        priority: existingTask.priority || "medium",
        category: existingTask.category || "",
        dueDate: existingTask.dueDate ? existingTask.dueDate.slice(0, 16) : "",
      });
    }
  }, [existingTask]);

  // 实时校验（当字段被触碰后）
  useEffect(() => {
    if (touched.title) {
      setErrors((prev) => ({
        ...prev,
        title: validateField("title", formData.title),
      }));
    }
  }, [formData.title, touched.title]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 标记所有字段为已触碰
    setTouched({
      title: true,
      description: true,
      status: true,
      priority: true,
      category: true,
      dueDate: true,
    });

    const titleError = validateField("title", formData.title);
    if (titleError) {
      setErrors({ title: titleError });
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      if (isEditMode) {
        updateTask(id, formData);
      } else {
        addTask(formData);
      }
      navigate("/");
    } catch (error) {
      setSubmitError(error.message || "操作失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold mb-6">
            {isEditMode ? "编辑任务" : "新建任务"}
          </h1>

          <ErrorMessage message={submitError} />

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 标题 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                标题 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-3 py-2 border rounded-md transition-colors ${
                  errors.title && touched.title
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                placeholder="输入任务标题"
                disabled={isSubmitting}
              />
              {touched.title && errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title}</p>
              )}
            </div>

            {/* 描述 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                描述
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500"
                placeholder="任务详细描述（可选）"
                disabled={isSubmitting}
              />
            </div>

            {/* 状态、优先级、分类 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  状态
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500"
                  disabled={isSubmitting}
                >
                  <option value="pending">待办</option>
                  <option value="in-progress">进行中</option>
                  <option value="completed">已完成</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  优先级
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500"
                  disabled={isSubmitting}
                >
                  <option value="low">低</option>
                  <option value="medium">中</option>
                  <option value="high">高</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  分类
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500"
                  placeholder="如：工作、生活"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* 截止日期 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                截止日期
              </label>
              <input
                type="datetime-local"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500"
                disabled={isSubmitting}
              />
            </div>

            {/* 按钮组 */}
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                disabled={isSubmitting}
              >
                取消
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {isSubmitting ? (
                  <LoadingSpinner />
                ) : isEditMode ? (
                  "保存"
                ) : (
                  "创建"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
