import { useState } from 'react';
import { X, Search } from 'lucide-react';
import { bibleBooks } from '../data/bible-data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
}

export function SearchModal({ isOpen, onClose, isDark = false }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredBooks = bibleBooks.filter(book =>
    book.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center animate-in fade-in duration-200">
      <div className={`rounded-t-3xl shadow-2xl w-full max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300 mt-auto ${
        isDark ? 'bg-[#1a1a1a]' : 'bg-[#f5f3f0]'
      }`}>
        {/* Header */}
        <div className={`flex items-center gap-3 p-5 border-b ${
          isDark ? 'border-gray-800' : 'border-gray-200/60'
        }`}>
          <Search className={`w-5 h-5 flex-shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder="성경 책 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`flex-1 outline-none text-[15px] bg-transparent ${
              isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
            }`}
            autoFocus
          />
          <button
            onClick={onClose}
            className={`p-2.5 rounded-full transition-all active:scale-95 flex-shrink-0 ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
            aria-label="닫기"
          >
            <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto max-h-[calc(90vh-85px)] p-5">
          {searchQuery === '' ? (
            <div className={`text-center py-12 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              <Search className={`w-10 h-10 mx-auto mb-3 ${isDark ? 'text-gray-700' : 'text-gray-300'}`} />
              <p className="text-[14px]">성경 책 이름을 검색하세요</p>
            </div>
          ) : filteredBooks.length > 0 ? (
            <div className="space-y-2">
              {filteredBooks.map(book => (
                <button
                  key={book.id}
                  onClick={onClose}
                  className={`w-full p-4 rounded-2xl border transition-all active:scale-98 text-left flex items-center justify-between ${
                    isDark 
                      ? 'bg-white/5 border-gray-800 hover:bg-white/8' 
                      : 'bg-white/60 border-gray-200 hover:bg-white/80'
                  }`}
                >
                  <div>
                    <h3 className={`text-[15px] font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{book.name}</h3>
                    <p className={`text-[13px] ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      {book.testament === 'old' ? '구약' : '신약'} · {book.chapters}장
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className={`text-center py-12 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              <p className="text-[14px]">검색 결과가 없습니다</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}