import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-lg mb-6">页面不存在</p>
      <Link to="/" className="text-blue-600 hover:underline">
        返回首页
      </Link>
    </div>
  );
}
