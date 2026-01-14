import { X } from 'lucide-react';

interface HighlightMenuProps {
  position: { top: number; left: number } | null;
  onColorSelect: (color: string) => void;
  onRemove: () => void;
  onClose: () => void;
  isDark: boolean;
}

const HIGHLIGHT_COLORS = [
  { name: '노란색', color: '#fef08a', darkColor: '#ca8a04' },
  { name: '초록색', color: '#bbf7d0', darkColor: '#16a34a' },
  { name: '파란색', color: '#bfdbfe', darkColor: '#2563eb' },
  { name: '분홍색', color: '#fbcfe8', darkColor: '#db2777' },
  { name: '보라색', color: '#e9d5ff', darkColor: '#9333ea' },
];

export function HighlightMenu({ 
  position, 
  onColorSelect, 
  onRemove, 
  onClose, 
  isDark 
}: HighlightMenuProps) {
  if (!position) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Menu */}
      <div
        className={`fixed z-50 rounded-2xl shadow-xl p-3 ${
          isDark ? 'bg-[#2a2a2a] border border-gray-700' : 'bg-white border border-gray-200'
        }`}
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
          transform: 'translate(-50%, -120%)',
        }}
      >
        <div className="flex items-center gap-2 mb-2 px-1">
          <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            형광펜
          </span>
          <button
            onClick={onClose}
            className={`ml-auto p-1 rounded-lg transition-colors ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
          >
            <X className={`w-3.5 h-3.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          {HIGHLIGHT_COLORS.map((item) => (
            <button
              key={item.color}
              onClick={() => onColorSelect(isDark ? item.darkColor : item.color)}
              className="w-8 h-8 rounded-full transition-transform active:scale-95 hover:scale-110 border-2 border-white shadow-md"
              style={{ backgroundColor: isDark ? item.darkColor : item.color }}
              aria-label={item.name}
            />
          ))}
          <div className={`w-px h-6 ${isDark ? 'bg-gray-700' : 'bg-gray-300'}`} />
          <button
            onClick={onRemove}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isDark 
                ? 'bg-white/10 text-gray-300 hover:bg-white/15' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            제거
          </button>
        </div>
      </div>
    </>
  );
}
