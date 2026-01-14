import { X } from 'lucide-react';
import { bibleBooks, BibleBook } from '../data/bible-data';
import { useState } from 'react';

interface BookChapterModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBook: BibleBook;
  currentChapter: number;
  onSelect: (book: BibleBook, chapter: number) => void;
  isDark: boolean;
  chaptersOnly?: boolean;
}

export function BookChapterModal({
  isOpen,
  onClose,
  currentBook,
  currentChapter,
  onSelect,
  isDark,
  chaptersOnly = false
}: BookChapterModalProps) {
  const [selectedBook, setSelectedBook] = useState<BibleBook>(currentBook);
  const [view, setView] = useState<'books' | 'chapters'>(chaptersOnly ? 'chapters' : 'chapters');

  if (!isOpen) return null;

  const handleBookSelect = (book: BibleBook) => {
    setSelectedBook(book);
    setView('chapters');
  };

  const handleChapterSelect = (chapter: number) => {
    onSelect(selectedBook, chapter);
    onClose();
  };

  const oldTestament = bibleBooks.filter(book => book.testament === 'old');
  const newTestament = bibleBooks.filter(book => book.testament === 'new');

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative w-full sm:max-w-md sm:rounded-2xl rounded-t-3xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col ${
        isDark ? 'bg-[#1a1a1a]' : 'bg-[#f5f3f0]'
      }`}>
        {/* Header */}
        <div className={`px-5 pt-5 pb-4 flex items-center justify-between border-b ${
          isDark ? 'border-gray-800' : 'border-gray-300/50'
        }`}>
          <div className="flex items-center gap-3">
            <h2 className={`text-lg font-semibold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {view === 'books' ? '책 선택' : selectedBook.name}
            </h2>
            {view === 'chapters' && !chaptersOnly && (
              <button
                onClick={() => setView('books')}
                className={`text-sm px-3 py-1 rounded-full transition-all ${
                  isDark
                    ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                    : 'bg-black/5 text-gray-700 hover:bg-black/10'
                }`}
              >
                책 변경
              </button>
            )}
          </div>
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
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {view === 'books' ? (
            <div className="space-y-6">
              {/* Old Testament */}
              <div>
                <h3 className={`text-xs font-semibold mb-3 ${
                  isDark ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  구약 (39권)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {oldTestament.map((book) => (
                    <button
                      key={book.id}
                      onClick={() => handleBookSelect(book)}
                      className={`py-3 px-2 rounded-xl text-sm font-medium transition-all active:scale-95 ${
                        selectedBook.id === book.id
                          ? isDark
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-600 text-white'
                          : isDark
                            ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                            : 'bg-black/5 text-gray-700 hover:bg-black/10'
                      }`}
                    >
                      {book.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* New Testament */}
              <div>
                <h3 className={`text-xs font-semibold mb-3 ${
                  isDark ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  신약 (27권)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {newTestament.map((book) => (
                    <button
                      key={book.id}
                      onClick={() => handleBookSelect(book)}
                      className={`py-3 px-2 rounded-xl text-sm font-medium transition-all active:scale-95 ${
                        selectedBook.id === book.id
                          ? isDark
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-600 text-white'
                          : isDark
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
          ) : (
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((chapter) => (
                <button
                  key={chapter}
                  onClick={() => handleChapterSelect(chapter)}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all active:scale-95 ${
                    selectedBook.id === currentBook.id && chapter === currentChapter
                      ? isDark
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-600 text-white'
                      : isDark
                        ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                        : 'bg-black/5 text-gray-700 hover:bg-black/10'
                  }`}
                >
                  {chapter}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer - Safe area for mobile */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </div>
  );
}