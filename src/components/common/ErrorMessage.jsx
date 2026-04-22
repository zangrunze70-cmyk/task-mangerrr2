export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <div className="p-3 text-sm text-red-700 bg-red-100 border border-red-400 rounded">
      {message}
    </div>
  );
}
