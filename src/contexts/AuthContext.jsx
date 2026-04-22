import { createContext, useReducer, useEffect } from "react";
import { storage } from "../utils/storage";
import { authAPI } from "../services/api";

// 初始状态
const initialState = {
  user: null,
  isLoading: true, // 初始化时检查本地存储
  error: null,
};

// Reducer
function authReducer(state, action) {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, isLoading: true, error: null };
    case "AUTH_SUCCESS":
      return {
        ...state,
        isLoading: false,
        user: action.payload,
        error: null,
      };
    case "AUTH_FAILURE":
      return {
        ...state,
        isLoading: false,
        user: null,
        error: action.payload,
      };
    case "LOGOUT":
      return {
        ...state,
        isLoading: false,
        user: null,
        error: null,
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

// 创建 Context
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // 初始化：尝试从本地存储恢复用户
  useEffect(() => {
    const initAuth = async () => {
      const token = storage.getToken();
      const cachedUser = storage.getUser();

      if (token && cachedUser) {
        // 简单验证 token 有效性（可选：调用 /auth/me）
        try {
          // 可选：调用接口验证
          // const user = await authAPI.getCurrentUser()
          // dispatch({ type: 'AUTH_SUCCESS', payload: user })
          dispatch({ type: "AUTH_SUCCESS", payload: cachedUser });
        } catch (error) {
          // token 失效，清除本地数据
          storage.clearAll();
          dispatch({ type: "AUTH_FAILURE", payload: "会话已过期，请重新登录" });
        }
      } else {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    initAuth();
  }, []);

  // 登录方法
  const login = async (credentials) => {
    dispatch({ type: "AUTH_START" });
    try {
      const data = await authAPI.login(credentials);
      const { token, user } = data;

      storage.setToken(token);
      storage.setUser(user);
      dispatch({ type: "AUTH_SUCCESS", payload: user });
      return { success: true };
    } catch (error) {
      dispatch({ type: "AUTH_FAILURE", payload: error.message });
      return { success: false, error: error.message };
    }
  };

  // 注册方法
  const register = async (userData) => {
    dispatch({ type: "AUTH_START" });
    try {
      const data = await authAPI.register(userData);
      const { token, user } = data;

      storage.setToken(token);
      storage.setUser(user);
      dispatch({ type: "AUTH_SUCCESS", payload: user });
      return { success: true };
    } catch (error) {
      dispatch({ type: "AUTH_FAILURE", payload: error.message });
      return { success: false, error: error.message };
    }
  };

  // 登出方法
  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error("登出接口调用失败:", error);
    } finally {
      storage.clearAll();
      dispatch({ type: "LOGOUT" });
    }
  };

  const value = {
    user: state.user,
    isLoading: state.isLoading,
    error: state.error,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
