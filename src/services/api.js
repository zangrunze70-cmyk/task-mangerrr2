import { storage } from "../utils/storage";

// ============================================
// 模拟后端数据（用于开发测试）
// ============================================
const MOCK_USERS = [
  {
    id: "1",
    username: "testuser",
    email: "test@example.com",
    password: "123456",
  },
];

// 模拟网络延迟
const mockDelay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// 模拟登录
const mockLogin = async (credentials) => {
  await mockDelay();
  const { email, password } = credentials;
  const user = MOCK_USERS.find(
    (u) => u.email === email && u.password === password,
  );
  if (!user) {
    throw new Error("邮箱或密码错误");
  }
  const { password: _, ...userWithoutPassword } = user;
  return {
    token: "mock-jwt-token-" + Date.now(),
    user: userWithoutPassword,
  };
};

// 模拟注册
const mockRegister = async (userData) => {
  await mockDelay();
  const { email, username, password } = userData;

  // 检查邮箱是否已存在
  const exists = MOCK_USERS.find((u) => u.email === email);
  if (exists) {
    throw new Error("邮箱已被注册");
  }

  // 创建新用户
  const newUser = {
    id: String(MOCK_USERS.length + 1),
    username,
    email,
    password,
  };
  MOCK_USERS.push(newUser);

  const { password: _, ...userWithoutPassword } = newUser;
  return {
    token: "mock-jwt-token-" + Date.now(),
    user: userWithoutPassword,
  };
};

// 模拟登出
const mockLogout = async () => {
  await mockDelay();
  return { success: true };
};

// 模拟获取当前用户
const mockGetCurrentUser = async () => {
  await mockDelay();
  const token = storage.getToken();
  if (!token) {
    throw new Error("未登录");
  }
  // 简单返回第一个用户（实际应该根据 token 解析）
  const user = MOCK_USERS[0];
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

// ============================================
// API 请求函数
// ============================================

// 公共请求（目前全部走 Mock）
const publicFetch = async (endpoint, options = {}) => {
  console.log(`[Mock API] ${options.method || "GET"} ${endpoint}`);

  // 登录
  if (endpoint === "/auth/login") {
    const body = JSON.parse(options.body || "{}");
    return mockLogin(body);
  }

  // 注册
  if (endpoint === "/auth/register") {
    const body = JSON.parse(options.body || "{}");
    return mockRegister(body);
  }

  // 其他接口
  return {};
};

// 带认证的请求
const authFetch = async (endpoint, options = {}) => {
  const token = storage.getToken();
  console.log(`[Mock API] Auth ${options.method || "GET"} ${endpoint}`);

  // 登出
  if (endpoint === "/auth/logout") {
    return mockLogout();
  }

  // 获取当前用户
  if (endpoint === "/auth/me") {
    return mockGetCurrentUser();
  }

  return {};
};

// 导出认证 API
export const authAPI = {
  login: (credentials) =>
    publicFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  register: (userData) =>
    publicFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),
  logout: () => authFetch("/auth/logout", { method: "POST" }),
  getCurrentUser: () => authFetch("/auth/me"),
};

export default authFetch;
