import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav className="bg-slate-800 border-b-2 border-red-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-red-500">🚨</div>
            <span className="text-xl font-bold text-white">CrimeScope</span>
          </Link>
          <div className="flex gap-6">
            <Link
              to="/"
              className="text-slate-300 hover:text-red-500 transition-colors font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/crimes"
              className="text-slate-300 hover:text-red-500 transition-colors font-medium"
            >
              Crimes
            </Link>
            <Link
              to="/analytics"
              className="text-slate-300 hover:text-red-500 transition-colors font-medium"
            >
              Analytics
            </Link>
            <Link
              to="/add-crime"
              className="text-slate-300 hover:text-red-500 transition-colors font-medium"
            >
              Report Crime
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
