import { BibleBook, getVerses } from '../data/bible-data';
import { ChevronLeft, ChevronRight, Home, Moon, Sun, Languages, Settings } from 'lucide-react';
import { useState } from 'react';
import { HighlightMenu } from './HighlightMenu';
import { Highlight } from '../App';

interface VerseViewerProps {
  book: BibleBook;
  chapter: number;
  onBack: () => void;
  onHome: () => void;
  onNextChapter: () => void;
  onPrevChapter: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  currentVersion: string;
  onOpenVersions: () => void;
  onOpenSettings: () => void;
  onOpenBookChapter?: () => void;
  onOpenChapterSelector?: () => void;
  fontSize: number;
  fontFamily: string;
  highlights: Highlight[];
  addHighlight: (highlight: Highlight) => void;
  removeHighlight: (id: string) => void;
}

export function VerseViewer({ 
  book, 
  chapter, 
  onBack, 
  onHome, 
  onNextChapter, 
  onPrevChapter,
  isDark,
  onToggleDark,
  currentVersion,
  onOpenVersions,
  onOpenSettings,
  onOpenBookChapter,
  onOpenChapterSelector,
  fontSize,
  fontFamily,
  highlights,
  addHighlight,
  removeHighlight
}: VerseViewerProps) {
  const verses = getVerses(book.id, chapter);
  const canGoPrev = chapter > 1;
  const canGoNext = chapter < book.chapters;
  
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
  const [selectedText, setSelectedText] = useState<{
    verse: number;
    startOffset: number;
    endOffset: number;
  } | null>(null);

  const handleTextSelection = (verseNumber: number) => {
    const selection = window.getSelection();
    if (!selection || selection.toString().trim().length === 0) {
      return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    // Get the text content of the verse
    const verseText = verses.find(v => v.verse === verseNumber)?.text || '';
    const selectedTextContent = selection.toString();
    
    // Find the start and end offsets
    const startOffset = verseText.indexOf(selectedTextContent);
    if (startOffset === -1) return;
    
    const endOffset = startOffset + selectedTextContent.length;

    setSelectedText({
      verse: verseNumber,
      startOffset,
      endOffset
    });

    setMenuPosition({
      top: rect.top + window.scrollY,
      left: rect.left + rect.width / 2
    });
  };

  const handleColorSelect = (color: string) => {
    if (!selectedText) return;

    const newHighlight: Highlight = {
      id: `${book.id}-${chapter}-${selectedText.verse}-${Date.now()}`,
      bookId: book.id,
      chapter,
      verse: selectedText.verse,
      startOffset: selectedText.startOffset,
      endOffset: selectedText.endOffset,
      color
    };

    addHighlight(newHighlight);
    handleCloseMenu();
  };

  const handleRemoveHighlight = () => {
    if (!selectedText) return;

    // Find and remove highlights that overlap with the selected text
    const verseHighlights = highlights.filter(
      h => h.bookId === book.id && h.chapter === chapter && h.verse === selectedText.verse
    );

    verseHighlights.forEach(h => {
      if (
        (selectedText.startOffset >= h.startOffset && selectedText.startOffset < h.endOffset) ||
        (selectedText.endOffset > h.startOffset && selectedText.endOffset <= h.endOffset) ||
        (selectedText.startOffset <= h.startOffset && selectedText.endOffset >= h.endOffset)
      ) {
        removeHighlight(h.id);
      }
    });

    handleCloseMenu();
  };

  const handleCloseMenu = () => {
    setMenuPosition(null);
    setSelectedText(null);
    window.getSelection()?.removeAllRanges();
  };

  const renderVerseWithHighlights = (verseNumber: number, text: string) => {
    const verseHighlights = highlights.filter(
      h => h.bookId === book.id && h.chapter === chapter && h.verse === verseNumber
    );

    if (verseHighlights.length === 0) {
      return text;
    }

    // Sort highlights by start offset
    verseHighlights.sort((a, b) => a.startOffset - b.startOffset);

    const segments: Array<{ text: string; color?: string }> = [];
    let lastIndex = 0;

    verseHighlights.forEach(h => {
      // Add text before highlight
      if (h.startOffset > lastIndex) {
        segments.push({ text: text.slice(lastIndex, h.startOffset) });
      }
      
      // Add highlighted text
      segments.push({
        text: text.slice(h.startOffset, h.endOffset),
        color: h.color
      });
      
      lastIndex = h.endOffset;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      segments.push({ text: text.slice(lastIndex) });
    }

    return segments.map((segment, index) => 
      segment.color ? (
        <span 
          key={index} 
          style={{ 
            backgroundColor: segment.color,
            borderRadius: '2px',
            padding: '2px 0'
          }}
        >
          {segment.text}
        </span>
      ) : (
        <span key={index}>{segment.text}</span>
      )
    );
  };

  return (
    <div className={`h-screen flex flex-col ${
      isDark ? 'bg-[#1a1a1a]' : 'bg-[#f5f3f0]'
    }`}>
      {/* Top Header */}
      <div className={`px-4 pt-4 pb-3 flex items-center justify-between border-b ${
        isDark ? 'border-gray-800' : 'border-gray-200/60'
      }`}>
        <button
          onClick={onHome}
          className={`p-2.5 rounded-full transition-all active:scale-95 ${
            isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
          }`}
          aria-label="홈으로"
        >
          <Home className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
        </button>
        <div className="text-center">
          <button
            onClick={onOpenBookChapter}
            className={`text-[15px] font-medium transition-colors ${
              isDark ? 'text-white hover:text-blue-400' : 'text-gray-900 hover:text-blue-600'
            }`}
          >
            {book.name} {chapter}
          </button>
          <div className={`text-[11px] mt-0.5 ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
            {currentVersion.toUpperCase()}
          </div>
        </div>
        <div className="flex items-center gap-1">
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
          <button
            onClick={onOpenVersions}
            className={`p-2.5 rounded-full transition-all active:scale-95 ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
            aria-label="버전 선택"
          >
            <Languages className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
          <button
            onClick={onOpenSettings}
            className={`p-2.5 rounded-full transition-all active:scale-95 ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
            aria-label="설정 열기"
          >
            <Settings className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
        </div>
      </div>

      {/* Main Content - Scrollable Verses */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[600px] mx-auto px-5 py-8 space-y-5">
          {verses.map(({ verse, text }) => (
            <div key={verse} className="space-y-1">
              <p 
                className={`leading-[1.85] tracking-[-0.01em] ${
                  isDark ? 'text-gray-100' : 'text-[#1a1a1a]'
                }`}
                style={{
                  fontSize: `${fontSize}px`,
                  fontFamily: fontFamily
                }}
                onMouseUp={() => handleTextSelection(verse)}
              >
                <sup className={`text-[13px] font-sans mr-2 font-medium ${
                  isDark ? 'text-gray-500' : 'text-gray-500'
                }`}>{verse}</sup>
                {renderVerseWithHighlights(verse, text)}
              </p>
            </div>
          ))}
        </div>
        
        {/* Footer Info */}
        <div className={`max-w-[600px] mx-auto px-5 mt-12 pt-6 pb-8 border-t ${
          isDark ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <p className={`text-[11px] text-center font-medium ${
            isDark ? 'text-gray-600' : 'text-gray-500'
          }`}>
            {currentVersion.toUpperCase()}
          </p>
          <p className={`text-[11px] text-center mt-1.5 ${
            isDark ? 'text-gray-700' : 'text-gray-400'
          }`}>
            Copyright © 2025 대한성서공회
          </p>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className={`border-t px-4 py-3 safe-area-bottom ${
        isDark ? 'bg-[#1a1a1a] border-gray-800' : 'bg-[#f5f3f0] border-gray-200/60'
      }`}>
        <div className="flex items-center justify-between gap-3 max-w-[600px] mx-auto">
          <button
            onClick={onPrevChapter}
            disabled={!canGoPrev}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[15px] font-medium transition-all active:scale-95 ${
              canGoPrev 
                ? isDark 
                  ? 'bg-white/10 hover:bg-white/15 text-white' 
                  : 'bg-black/5 hover:bg-black/8 text-gray-900'
                : isDark 
                  ? 'bg-white/5 text-gray-700 cursor-not-allowed opacity-40' 
                  : 'bg-black/5 text-gray-400 cursor-not-allowed opacity-40'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            이전
          </button>

          <button
            onClick={onOpenChapterSelector}
            className={`px-5 py-2.5 rounded-full text-[15px] font-medium transition-all active:scale-95 ${
              isDark 
                ? 'text-gray-400 hover:bg-white/10 hover:text-white' 
                : 'text-gray-600 hover:bg-black/5 hover:text-gray-900'
            }`}
          >
            장 선택
          </button>

          <button
            onClick={onNextChapter}
            disabled={!canGoNext}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[15px] font-medium transition-all active:scale-95 ${
              canGoNext 
                ? isDark 
                  ? 'bg-white/10 hover:bg-white/15 text-white' 
                  : 'bg-black/5 hover:bg-black/8 text-gray-900'
                : isDark 
                  ? 'bg-white/5 text-gray-700 cursor-not-allowed opacity-40' 
                  : 'bg-black/5 text-gray-400 cursor-not-allowed opacity-40'
            }`}
          >
            다음
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Highlight Menu */}
      {menuPosition && (
        <HighlightMenu
          position={menuPosition}
          onClose={handleCloseMenu}
          onColorSelect={handleColorSelect}
          onRemove={handleRemoveHighlight}
          isDark={isDark}
        />
      )}
    </div>
  );
}