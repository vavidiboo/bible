import { X, Search, Download, Check } from 'lucide-react';
import { useState } from 'react';
import { bibleVersions, BibleVersion } from '../data/bible-data';

interface VersionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentVersion: string;
  onSelectVersion: (versionId: string) => void;
  isDark: boolean;
}

export function VersionModal({ isOpen, onClose, currentVersion, onSelectVersion, isDark }: VersionModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredVersions = bibleVersions.filter(version =>
    version.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    version.shortName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const recentlyUsed = bibleVersions.filter(v => ['krv', 'niv', 'kjv'].includes(v.id));
  const otherVersions = filteredVersions.filter(v => !['krv', 'niv', 'kjv'].includes(v.id));

  const VersionItem = ({ version }: { version: BibleVersion }) => {
    const isSelected = version.id === currentVersion;
    
    return (
      <button
        onClick={() => {
          onSelectVersion(version.id);
          onClose();
        }}
        className={`w-full p-4 rounded-2xl transition-all active:scale-98 text-left flex items-center justify-between ${
          isDark 
            ? isSelected
              ? 'bg-blue-900/20 border border-blue-500/50'
              : 'bg-white/5 border border-gray-800 hover:bg-white/8'
            : isSelected
              ? 'bg-blue-50 border border-blue-200'
              : 'bg-white/60 border border-gray-200 hover:bg-white/80'
        }`}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className={`text-[15px] font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {version.shortName}
            </h3>
            {isSelected && <Check className="w-4 h-4 text-blue-500" />}
          </div>
          <p className={`text-[12px] mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {version.description}
          </p>
        </div>
        {!isSelected && (
          <Download className={`w-4 h-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
        )}
      </button>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className={`rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-lg max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300 ${
        isDark ? 'bg-[#1a1a1a]' : 'bg-[#f5f3f0]'
      }`}>
        {/* Header */}
        <div className={`p-5 border-b ${isDark ? 'border-gray-800' : 'border-gray-200/60'}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className={`text-[20px] font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>버전</h2>
              <p className={`text-[12px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                {bibleVersions.length}개 버전 사용 가능
              </p>
            </div>
            <button
              onClick={onClose}
              className={`p-2.5 rounded-full transition-all active:scale-95 ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
              aria-label="닫기"
            >
              <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
            </button>
          </div>

          {/* Search */}
          <div className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl ${
            isDark ? 'bg-white/5 border border-gray-800' : 'bg-white/60 border border-gray-200'
          }`}>
            <Search className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="검색"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`flex-1 bg-transparent outline-none text-[15px] ${
                isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
              }`}
            />
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-170px)] p-5">
          {/* Recently Used */}
          <div className="mb-6">
            <h3 className={`text-[13px] font-semibold mb-3 px-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              최근 사용
            </h3>
            <div className="space-y-2">
              {recentlyUsed.map(version => (
                <VersionItem key={version.id} version={version} />
              ))}
            </div>
          </div>

          {/* Other Versions */}
          {otherVersions.length > 0 && (
            <div>
              <h3 className={`text-[13px] font-semibold mb-3 px-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                다른 버전
              </h3>
              <div className="space-y-2">
                {otherVersions.map(version => (
                  <VersionItem key={version.id} version={version} />
                ))}
              </div>
            </div>
          )}

          {filteredVersions.length === 0 && (
            <div className={`text-center py-12 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              <p className="text-[14px]">검색 결과가 없습니다</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}