import { Book, Search, Moon, Sun, Settings } from 'lucide-react';

interface HeaderProps {
  onSearchClick: () => void;
  isDark?: boolean;
  onToggleDark?: () => void;
  onSettingsClick?: () => void;
}

export function Header({ onSearchClick, isDark = false, onToggleDark, onSettingsClick }: HeaderProps) {
  return (
    <header className={`px-4 py-3 border-b ${
      isDark 
        ? 'bg-[#1a1a1a] border-gray-800' 
        : 'bg-[#f5f3f0] border-gray-200/60'
    }`}>
      <div className="max-w-[600px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Book className={`w-[22px] h-[22px] ${isDark ? 'text-white' : 'text-gray-900'}`} />
          <h1 className={`text-[17px] font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>성경</h1>
        </div>
        <div className="flex items-center gap-1">
          {onToggleDark && (
            <button
              onClick={onToggleDark}
              className={`p-2.5 rounded-full transition-all active:scale-95 ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
              aria-label="다크모드 전환"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-gray-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          )}
          {onSettingsClick && (
            <button
              onClick={onSettingsClick}
              className={`p-2.5 rounded-full transition-all active:scale-95 ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
              aria-label="설정"
            >
              <Settings className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
            </button>
          )}
          <button
            onClick={onSearchClick}
            className={`p-2.5 rounded-full transition-all active:scale-95 ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
            aria-label="검색"
          >
            <Search className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
        </div>
      </div>
    </header>
  );
}