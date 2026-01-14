import { Book, Bookmark, Clock, TrendingUp, ChevronRight } from 'lucide-react';
import { BibleBook } from '../data/bible-data';

interface ModernHomeProps {
  onSelectBook: (book: BibleBook) => void;
  onViewAllBooks: () => void;
  isDark: boolean;
}

export function ModernHome({ onSelectBook, onViewAllBooks, isDark }: ModernHomeProps) {
  const popularBooks = [
    { id: 'john', name: '요한복음', chapters: 21, testament: 'new' as const, description: '예수님의 신성과 사랑' },
    { id: 'psalms', name: '시편', chapters: 150, testament: 'old' as const, description: '찬양과 기도의 노래' },
    { id: 'genesis', name: '창세기', chapters: 50, testament: 'old' as const, description: '만물의 시작' },
    { id: 'matthew', name: '마태복음', chapters: 28, testament: 'new' as const, description: '예수님의 가르침' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="space-y-3">
        <h1 className={`text-[28px] font-serif tracking-tight ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          오늘의 말씀
        </h1>
        <div className={`p-6 rounded-2xl border ${
          isDark 
            ? 'bg-white/5 border-gray-800' 
            : 'bg-white/60 border-gray-200'
        }`}>
          <p className={`text-[12px] mb-3 font-medium ${
            isDark ? 'text-gray-500' : 'text-gray-500'
          }`}>시편 23:1</p>
          <p className={`text-[19px] leading-[1.6] font-serif ${
            isDark ? 'text-gray-100' : 'text-gray-800'
          }`}>
            여호와는 나의 목자시니<br />내게 부족함이 없으리로다
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button className={`p-5 rounded-2xl border transition-all active:scale-98 text-left ${
          isDark 
            ? 'bg-white/5 border-gray-800 hover:bg-white/8' 
            : 'bg-white/60 border-gray-200 hover:bg-white/80'
        }`}>
          <Clock className={`w-6 h-6 mb-3 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`} />
          <p className={`text-[15px] font-semibold mb-1 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>계속 읽기</p>
          <p className={`text-[13px] ${
            isDark ? 'text-gray-500' : 'text-gray-500'
          }`}>창세기 1장</p>
        </button>

        <button className={`p-5 rounded-2xl border transition-all active:scale-98 text-left ${
          isDark 
            ? 'bg-white/5 border-gray-800 hover:bg-white/8' 
            : 'bg-white/60 border-gray-200 hover:bg-white/80'
        }`}>
          <Bookmark className={`w-6 h-6 mb-3 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`} />
          <p className={`text-[15px] font-semibold mb-1 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>북마크</p>
          <p className={`text-[13px] ${
            isDark ? 'text-gray-500' : 'text-gray-500'
          }`}>저장한 구절</p>
        </button>
      </div>

      {/* Popular Books */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className={`text-[15px] font-semibold ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>인기 있는 책</h2>
        </div>
        <div className="space-y-2">
          {popularBooks.map(book => (
            <button
              key={book.id}
              onClick={() => onSelectBook(book)}
              className={`w-full p-4 rounded-2xl border text-left transition-all active:scale-98 flex items-center justify-between ${
                isDark 
                  ? 'bg-white/5 border-gray-800 hover:bg-white/8' 
                  : 'bg-white/60 border-gray-200 hover:bg-white/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  book.testament === 'old'
                    ? isDark
                      ? 'bg-blue-900/30'
                      : 'bg-blue-50'
                    : isDark
                      ? 'bg-purple-900/30'
                      : 'bg-purple-50'
                }`}>
                  <Book className={`w-5 h-5 ${
                    book.testament === 'old'
                      ? isDark ? 'text-blue-400' : 'text-blue-600'
                      : isDark ? 'text-purple-400' : 'text-purple-600'
                  }`} />
                </div>
                <div>
                  <h3 className={`text-[16px] font-semibold mb-0.5 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>{book.name}</h3>
                  <p className={`text-[13px] ${
                    isDark ? 'text-gray-500' : 'text-gray-500'
                  }`}>{book.description} · {book.chapters}장</p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 ${
                isDark ? 'text-gray-600' : 'text-gray-400'
              }`} />
            </button>
          ))}
        </div>
      </div>

      {/* All Books Button */}
      <button 
        onClick={onViewAllBooks}
        className={`w-full p-4 rounded-2xl border text-[15px] font-semibold transition-all active:scale-98 flex items-center justify-center gap-2 ${
          isDark 
            ? 'bg-white text-gray-900 border-white hover:bg-gray-100' 
            : 'bg-gray-900 text-white border-gray-900 hover:bg-gray-800'
        }`}
      >
        <Book className="w-5 h-5" />
        모든 성경 책 보기
      </button>
    </div>
  );
}