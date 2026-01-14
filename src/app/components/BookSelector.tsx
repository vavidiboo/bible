import { bibleBooks, BibleBook } from '../data/bible-data';
import { Home } from 'lucide-react';

interface BookSelectorProps {
  onSelectBook: (book: BibleBook) => void;
  onBack: () => void;
  isDark: boolean;
}

export function BookSelector({ onSelectBook, onBack, isDark }: BookSelectorProps) {
  const oldTestament = bibleBooks.filter(book => book.testament === 'old');
  const newTestament = bibleBooks.filter(book => book.testament === 'new');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className={`p-2.5 rounded-full transition-all active:scale-95 ${
            isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
          }`}
          aria-label="홈으로"
        >
          <Home className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
        </button>
        <h1 className={`text-[22px] font-serif ${isDark ? 'text-white' : 'text-gray-900'}`}>
          성경 책
        </h1>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className={`text-[13px] font-semibold mb-3 px-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            구약 (39권)
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {oldTestament.map(book => (
              <button
                key={book.id}
                onClick={() => onSelectBook(book)}
                className={`py-3 px-2 rounded-xl text-[14px] font-medium transition-all active:scale-95 ${
                  isDark 
                    ? 'bg-white/10 text-gray-300 hover:bg-white/15' 
                    : 'bg-black/5 text-gray-700 hover:bg-black/10'
                }`}
              >
                {book.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className={`text-[13px] font-semibold mb-3 px-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            신약 (27권)
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {newTestament.map(book => (
              <button
                key={book.id}
                onClick={() => onSelectBook(book)}
                className={`py-3 px-2 rounded-xl text-[14px] font-medium transition-all active:scale-95 ${
                  isDark 
                    ? 'bg-white/10 text-gray-300 hover:bg-white/15' 
                    : 'bg-black/5 text-gray-700 hover:bg-black/10'
                }`}
              >
                {book.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}