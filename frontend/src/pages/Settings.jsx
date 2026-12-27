import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { dark, toggleTheme } = useTheme();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-[#858398]">Manage appearance and workspace preferences</p>
      </div>

      <div className="cx-card p-6 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Color Theme</h2>
          <p className="text-sm text-[#858398]">
            Switch between light and dark mode across CampusX
          </p>
        </div>
        <button onClick={toggleTheme} className="cx-btn-secondary">
          {dark ? (
            <>
              <Sun className="w-4 h-4" strokeWidth={1.5} />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-4 h-4" strokeWidth={1.5} />
              Dark Mode
            </>
          )}
        </button>
      </div>
    </div>
  );
}
