import { useMemo } from "react";

/**
 * 日期范围过滤辅助函数
 */
function isWithinDateRange(dueDate, range) {
  if (!dueDate) return range === "all";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);

  switch (range) {
    case "today":
      return due.getTime() === today.getTime();
    case "week": {
      const weekLater = new Date(today);
      weekLater.setDate(today.getDate() + 7);
      return due >= today && due <= weekLater;
    }
    case "month": {
      const monthLater = new Date(today);
      monthLater.setMonth(today.getMonth() + 1);
      return due >= today && due <= monthLater;
    }
    case "overdue":
      return due < today;
    default:
      return true;
  }
}

/**
 * 过滤和排序任务的 Hook
 */
export function useTaskFilter(tasks, filter, sortBy, sortOrder) {
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // 状态过滤
    if (filter.status !== "all") {
      result = result.filter((t) => t.status === filter.status);
    }
    // 优先级过滤
    if (filter.priority !== "all") {
      result = result.filter((t) => t.priority === filter.priority);
    }
    // 分类过滤
    if (filter.category !== "all") {
      result = result.filter((t) => t.category === filter.category);
    }
    // 搜索过滤（标题/描述）
    if (filter.search.trim()) {
      const keyword = filter.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(keyword) ||
          (t.description && t.description.toLowerCase().includes(keyword)),
      );
    }
    // 日期范围过滤
    if (filter.dateRange && filter.dateRange !== "all") {
      result = result.filter((t) =>
        isWithinDateRange(t.dueDate, filter.dateRange),
      );
    }

    // 排序
    result.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      // 处理日期类型
      if (
        sortBy === "dueDate" ||
        sortBy === "createdAt" ||
        sortBy === "updatedAt"
      ) {
        aVal = aVal ? new Date(aVal).getTime() : 0;
        bVal = bVal ? new Date(bVal).getTime() : 0;
      }
      // 处理优先级（自定义权重）
      if (sortBy === "priority") {
        const priorityWeight = { high: 3, medium: 2, low: 1 };
        aVal = priorityWeight[a.priority] || 0;
        bVal = priorityWeight[b.priority] || 0;
      }

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [tasks, filter, sortBy, sortOrder]);

  return filteredTasks;
}
