import { X, Type, Minus, Plus } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  fontSize: number;
  onFontSizeChange: (size: number) => void;
  fontFamily: string;
  onFontFamilyChange: (font: string) => void;
}

const MIN_FONT_SIZE = 12;
const MAX_FONT_SIZE = 36;

const FONT_FAMILIES = [
  { label: 'Serif (기본)', value: 'serif' },
  { label: 'Sans-serif', value: 'sans-serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Times', value: '"Times New Roman", serif' },
  { label: 'Palatino', value: '"Palatino Linotype", serif' },
];

export function SettingsModal({ 
  isOpen, 
  onClose, 
  isDark,
  fontSize,
  onFontSizeChange,
  fontFamily,
  onFontFamilyChange
}: SettingsModalProps) {
  if (!isOpen) return null;

  const handleDecrease = () => {
    if (fontSize > MIN_FONT_SIZE) {
      onFontSizeChange(fontSize - 1);
    }
  };

  const handleIncrease = () => {
    if (fontSize < MAX_FONT_SIZE) {
      onFontSizeChange(fontSize + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className={`relative w-full sm:max-w-md sm:rounded-2xl rounded-t-3xl overflow-hidden shadow-2xl ${
        isDark ? 'bg-[#2a2a2a]' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`px-5 pt-5 pb-4 flex items-center justify-between border-b ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h2 className={`text-lg font-semibold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            텍스트 설정
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
            aria-label="닫기"
          >
            <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Font Size */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Type className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
              <label className={`text-sm font-medium ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                글자 크기
              </label>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleDecrease}
                disabled={fontSize <= MIN_FONT_SIZE}
                className={`p-3 rounded-xl transition-all active:scale-95 ${
                  fontSize <= MIN_FONT_SIZE
                    ? isDark
                      ? 'bg-white/5 text-gray-700 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : isDark
                      ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-label="글자 크기 감소"
              >
                <Minus className="w-5 h-5" />
              </button>
              
              <div className="flex-1 text-center">
                <div className={`text-2xl font-semibold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {fontSize}
                </div>
                <div className={`text-xs mt-1 ${
                  isDark ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  {MIN_FONT_SIZE}~{MAX_FONT_SIZE}px
                </div>
              </div>
              
              <button
                onClick={handleIncrease}
                disabled={fontSize >= MAX_FONT_SIZE}
                className={`p-3 rounded-xl transition-all active:scale-95 ${
                  fontSize >= MAX_FONT_SIZE
                    ? isDark
                      ? 'bg-white/5 text-gray-700 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : isDark
                      ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-label="글자 크기 증가"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Font Family */}
          <div>
            <label className={`text-sm font-medium mb-3 block ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              폰트
            </label>
            <div className="space-y-2">
              {FONT_FAMILIES.map((font) => (
                <button
                  key={font.value}
                  onClick={() => onFontFamilyChange(font.value)}
                  className={`w-full px-4 py-3 rounded-xl text-left transition-all active:scale-[0.98] ${
                    fontFamily === font.value
                      ? isDark
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-600 text-white'
                      : isDark
                        ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  style={{ fontFamily: font.value }}
                >
                  {font.label}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className={`text-sm font-medium mb-3 block ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              미리보기
            </label>
            <div className={`p-4 rounded-xl ${
              isDark ? 'bg-white/5' : 'bg-gray-50'
            }`}>
              <p 
                className={`leading-[1.85] tracking-[-0.01em] ${
                  isDark ? 'text-gray-100' : 'text-[#1a1a1a]'
                }`}
                style={{ 
                  fontSize: `${fontSize}px`,
                  fontFamily: fontFamily
                }}
              >
                <sup className={`text-[13px] font-sans mr-2 font-medium ${
                  isDark ? 'text-gray-500' : 'text-gray-500'
                }`}>1</sup>
                태초에 하나님이 천지를 창조하시니라
              </p>
            </div>
          </div>
        </div>

        {/* Footer - Safe area for mobile */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </div>
  );
}