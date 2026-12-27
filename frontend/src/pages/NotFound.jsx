import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8F7FC] dark:bg-[#13121D]">
      <div className="cx-card p-10 max-w-md w-full text-center">
        <p className="text-sm font-semibold text-[#8064E9] mb-2">404</p>
        <h1 className="text-2xl font-semibold mb-2">Page not found</h1>
        <p className="text-sm text-[#858398] mb-6">
          The CampusX page you requested does not exist or has been moved.
        </p>
        <Link to="/" className="cx-btn-primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}
