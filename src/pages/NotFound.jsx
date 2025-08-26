import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <Link to="/login" className="text-blue-500 mt-4">Go to Login</Link>
    </div>
  );
}
