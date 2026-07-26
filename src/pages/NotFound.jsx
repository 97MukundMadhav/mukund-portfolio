import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="mb-4 text-7xl font-bold">404</h1>
      <p className="mb-6 text-lg text-slate-400">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="rounded-lg bg-blue-600 px-6 py-3 transition hover:bg-blue-500"
      >
        Back Home
      </Link>
    </div>
  );
}

export default NotFound;