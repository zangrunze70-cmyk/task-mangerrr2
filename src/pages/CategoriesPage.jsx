import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import { useTask } from "../hooks/useTask";

export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useTask();
  const [newCategory, setNewCategory] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (newCategory.trim()) {
      const success = addCategory(newCategory.trim());
      if (success) {
        setNewCategory("");
      } else {
        alert("分类已存在或无效");
      }
    }
  };

  const handleUpdate = (oldName) => {
    if (editValue.trim() && editValue !== oldName) {
      const success = updateCategory(oldName, editValue.trim());
      if (success) {
        setEditingCategory(null);
      } else {
        alert("分类名称已存在");
      }
    } else {
      setEditingCategory(null);
    }
  };

  const handleDelete = (categoryName) => {
    if (
      window.confirm(
        `确定删除分类“${categoryName}”吗？关联的任务将变为未分类。`,
      )
    ) {
      deleteCategory(categoryName);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">分类管理</h1>

        {/* 添加新分类 */}
        <form onSubmit={handleAdd} className="mb-8 flex gap-2">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="新分类名称"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            添加
          </button>
        </form>

        {/* 分类列表 */}
        <div className="bg-white rounded-lg shadow divide-y">
          {categories.map((cat) => (
            <div key={cat} className="p-4 flex items-center justify-between">
              {editingCategory === cat ? (
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-1 px-3 py-1 border border-gray-300 rounded-md"
                    autoFocus
                  />
                  <button
                    onClick={() => handleUpdate(cat)}
                    className="px-3 py-1 bg-green-600 text-white rounded-md"
                  >
                    保存
                  </button>
                  <button
                    onClick={() => setEditingCategory(null)}
                    className="px-3 py-1 border border-gray-300 rounded-md"
                  >
                    取消
                  </button>
                </div>
              ) : (
                <>
                  <span className="text-lg">{cat}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingCategory(cat);
                        setEditValue(cat);
                      }}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => handleDelete(cat)}
                      className="text-red-600 hover:text-red-800"
                    >
                      删除
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
