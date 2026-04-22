export default function BatchActionBar({
  selectedCount,
  onClear,
  onMarkAsStatus,
  onDelete,
}) {
  if (selectedCount === 0) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 flex flex-wrap items-center justify-between">
      <span className="text-blue-800">
        已选择 <strong>{selectedCount}</strong> 项任务
      </span>
      <div className="flex space-x-2">
        <select
          onChange={(e) => {
            if (e.target.value) {
              onMarkAsStatus(e.target.value);
              e.target.value = "";
            }
          }}
          className="px-3 py-1 border border-gray-300 rounded-md text-sm"
        >
          <option value="">标记为...</option>
          <option value="pending">待办</option>
          <option value="in-progress">进行中</option>
          <option value="completed">已完成</option>
        </select>
        <button
          onClick={onDelete}
          className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
        >
          批量删除
        </button>
        <button
          onClick={onClear}
          className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
        >
          取消选择
        </button>
      </div>
    </div>
  );
}
