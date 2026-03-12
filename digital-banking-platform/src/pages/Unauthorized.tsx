import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
      <div className="h-20 w-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
        <svg className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">Access Denied</h1>
      <p className="text-lg text-slate-500 mb-8 text-center max-w-md">
        You do not have the necessary permissions to view this page.
      </p>
      <Link to="/dashboard" className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-medium transition-colors shadow-sm">
        Return to Dashboard
      </Link>
    </div>
  );
}
