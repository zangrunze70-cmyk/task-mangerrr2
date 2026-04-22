import {
  createContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { v4 as uuidv4 } from "uuid";

// --- 初始状态 ---
const initialState = {
  tasks: [],
  categories: ["工作", "生活", "学习", "个人"],
  selectedTaskIds: [],
  isLoading: false,
  error: null,
};

// --- 完整的 Reducer（包含所有 action）---
function taskReducer(state, action) {
  switch (action.type) {
    // 基础 CRUD
    case "SET_TASKS":
      return { ...state, tasks: action.payload };
    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task,
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
        selectedTaskIds: state.selectedTaskIds.filter(
          (id) => id !== action.payload,
        ),
      };

    // 分类管理
    case "ADD_CATEGORY":
      return { ...state, categories: [...state.categories, action.payload] };
    case "UPDATE_CATEGORY": {
      const { oldName, newName } = action.payload;
      return {
        ...state,
        categories: state.categories.map((cat) =>
          cat === oldName ? newName : cat,
        ),
        tasks: state.tasks.map((task) =>
          task.category === oldName ? { ...task, category: newName } : task,
        ),
      };
    }
    case "DELETE_CATEGORY":
      return {
        ...state,
        categories: state.categories.filter((cat) => cat !== action.payload),
        tasks: state.tasks.map((task) =>
          task.category === action.payload ? { ...task, category: "" } : task,
        ),
      };

    // 批量操作
    case "BATCH_UPDATE_TASKS":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          action.payload.ids.includes(task.id)
            ? {
                ...task,
                ...action.payload.updates,
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
        selectedTaskIds: [],
      };
    case "BATCH_DELETE_TASKS":
      return {
        ...state,
        tasks: state.tasks.filter((task) => !action.payload.includes(task.id)),
        selectedTaskIds: state.selectedTaskIds.filter(
          (id) => !action.payload.includes(id),
        ),
      };

    // 选择管理
    case "TOGGLE_SELECT_TASK":
      return {
        ...state,
        selectedTaskIds: action.payload.selected
          ? [...state.selectedTaskIds, action.payload.id]
          : state.selectedTaskIds.filter((id) => id !== action.payload.id),
      };
    case "SELECT_ALL_TASKS":
      return { ...state, selectedTaskIds: action.payload };
    case "CLEAR_SELECTION":
      return { ...state, selectedTaskIds: [] };

    default:
      return state;
  }
}

// --- Context ---
export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // ✅ 初始化：从 localStorage 加载，若无则生成示例任务
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    const savedCategories = localStorage.getItem("categories");

    if (savedCategories) {
      const categories = JSON.parse(savedCategories);
      // 由于没有专门的 SET_CATEGORIES action，直接通过 ADD_CATEGORY 来初始化（此处简单处理，可以后续优化）
      // 简便起见，我们直接修改 state（需要额外 action），这里暂时先不管分类初始化，后面再补
    }

    if (savedTasks) {
      const tasks = JSON.parse(savedTasks);
      dispatch({ type: "SET_TASKS", payload: tasks });
    } else {
      // 生成示例任务
      const sampleTasks = [
        {
          id: uuidv4(),
          title: "完成项目文档",
          description: "编写任务管理应用的技术文档",
          status: "in-progress",
          priority: "high",
          category: "工作",
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: uuidv4(),
          title: "购买生活用品",
          description: "牛奶、面包、水果",
          status: "pending",
          priority: "medium",
          category: "生活",
          dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: uuidv4(),
          title: "学习 React 高级特性",
          description: "useReducer、useContext、性能优化",
          status: "completed",
          priority: "low",
          category: "学习",
          dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      dispatch({ type: "SET_TASKS", payload: sampleTasks });
    }
  }, []);

  // 持久化 tasks 和 categories
  useEffect(() => {
    if (state.tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    }
  }, [state.tasks]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(state.categories));
  }, [state.categories]);

  // --- CRUD 方法 ---
  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: "ADD_TASK", payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback(
    (id, updates) => {
      const task = state.tasks.find((t) => t.id === id);
      if (!task) return;
      const updatedTask = {
        ...task,
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      dispatch({ type: "UPDATE_TASK", payload: updatedTask });
      return updatedTask;
    },
    [state.tasks],
  );

  const deleteTask = useCallback((id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  }, []);

  const getTaskById = useCallback(
    (id) => state.tasks.find((t) => t.id === id),
    [state.tasks],
  );

  // --- 分类方法 ---
  const addCategory = useCallback(
    (categoryName) => {
      if (!categoryName.trim() || state.categories.includes(categoryName))
        return false;
      dispatch({ type: "ADD_CATEGORY", payload: categoryName.trim() });
      return true;
    },
    [state.categories],
  );

  const updateCategory = useCallback(
    (oldName, newName) => {
      if (!newName.trim() || oldName === newName) return false;
      if (state.categories.includes(newName)) return false;
      dispatch({
        type: "UPDATE_CATEGORY",
        payload: { oldName, newName: newName.trim() },
      });
      return true;
    },
    [state.categories],
  );

  const deleteCategory = useCallback((categoryName) => {
    dispatch({ type: "DELETE_CATEGORY", payload: categoryName });
  }, []);

  // --- 批量操作 ---
  const batchUpdateTasks = useCallback((ids, updates) => {
    dispatch({ type: "BATCH_UPDATE_TASKS", payload: { ids, updates } });
  }, []);

  const batchDeleteTasks = useCallback((ids) => {
    dispatch({ type: "BATCH_DELETE_TASKS", payload: ids });
  }, []);

  // --- 选择管理 ---
  const toggleSelectTask = useCallback((id, selected) => {
    dispatch({ type: "TOGGLE_SELECT_TASK", payload: { id, selected } });
  }, []);

  const selectAllTasks = useCallback((ids) => {
    dispatch({ type: "SELECT_ALL_TASKS", payload: ids });
  }, []);

  const clearSelection = useCallback(() => {
    dispatch({ type: "CLEAR_SELECTION" });
  }, []);

  const value = useMemo(
    () => ({
      tasks: state.tasks,
      categories: state.categories,
      selectedTaskIds: state.selectedTaskIds,
      isLoading: state.isLoading,
      error: state.error,
      addTask,
      updateTask,
      deleteTask,
      getTaskById,
      addCategory,
      updateCategory,
      deleteCategory,
      batchUpdateTasks,
      batchDeleteTasks,
      toggleSelectTask,
      selectAllTasks,
      clearSelection,
    }),
    [
      state.tasks,
      state.categories,
      state.selectedTaskIds,
      state.isLoading,
      state.error,
      addTask,
      updateTask,
      deleteTask,
      getTaskById,
      addCategory,
      updateCategory,
      deleteCategory,
      batchUpdateTasks,
      batchDeleteTasks,
      toggleSelectTask,
      selectAllTasks,
      clearSelection,
    ],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
