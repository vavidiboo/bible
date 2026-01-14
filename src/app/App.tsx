import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { ModernHome } from "./components/ModernHome";
import { BookSelector } from "./components/BookSelector";
import { VerseViewer } from "./components/VerseViewer";
import { SearchModal } from "./components/SearchModal";
import { VersionModal } from "./components/VersionModal";
import { SettingsModal } from "./components/SettingsModal";
import { BookChapterModal } from "./components/BookChapterModal";
import { BibleBook } from "./data/bible-data";

type View = "home" | "books" | "verses";

export interface Highlight {
  id: string;
  bookId: string;
  chapter: number;
  verse: number;
  startOffset: number;
  endOffset: number;
  color: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedBook, setSelectedBook] =
    useState<BibleBook | null>(null);
  const [selectedChapter, setSelectedChapter] =
    useState<number>(1);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVersionOpen, setIsVersionOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isBookChapterOpen, setIsBookChapterOpen] =
    useState(false);
  const [chaptersOnlyMode, setChaptersOnlyMode] =
    useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("bible-isDark");
    return saved ? JSON.parse(saved) : false;
  });
  const [currentVersion, setCurrentVersion] = useState(() => {
    const saved = localStorage.getItem("bible-version");
    return saved || "krv";
  });
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem("bible-fontSize");
    return saved ? parseInt(saved) : 19;
  });
  const [fontFamily, setFontFamily] = useState(() => {
    const saved = localStorage.getItem("bible-fontFamily");
    return saved || "serif";
  });
  const [highlights, setHighlights] = useState<Highlight[]>(
    () => {
      const saved = localStorage.getItem("bible-highlights");
      return saved ? JSON.parse(saved) : [];
    },
  );

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem(
      "bible-isDark",
      JSON.stringify(isDark),
    );
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("bible-version", currentVersion);
  }, [currentVersion]);

  useEffect(() => {
    localStorage.setItem("bible-fontSize", fontSize.toString());
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem("bible-fontFamily", fontFamily);
  }, [fontFamily]);

  useEffect(() => {
    localStorage.setItem(
      "bible-highlights",
      JSON.stringify(highlights),
    );
  }, [highlights]);

  const addHighlight = (highlight: Highlight) => {
    setHighlights([...highlights, highlight]);
  };

  const removeHighlight = (highlightId: string) => {
    setHighlights(
      highlights.filter((h) => h.id !== highlightId),
    );
  };

  const handleSelectBook = (book: BibleBook) => {
    setSelectedBook(book);
    setIsBookChapterOpen(true);
  };

  const handleSelectChapter = (chapter: number) => {
    setSelectedChapter(chapter);
    setCurrentView("verses");
  };

  const handleBackToBooks = () => {
    setCurrentView("books");
    setSelectedBook(null);
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setSelectedBook(null);
  };

  const handleNextChapter = () => {
    if (
      selectedBook &&
      selectedChapter < selectedBook.chapters
    ) {
      setSelectedChapter(selectedChapter + 1);
    }
  };

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    }
  };

  const handleBookChapterSelect = (
    book: BibleBook,
    chapter: number,
  ) => {
    setSelectedBook(book);
    setSelectedChapter(chapter);
    setCurrentView("verses");
    setIsBookChapterOpen(false);
    setChaptersOnlyMode(false);
  };

  const handleOpenBookChapter = (
    chaptersOnly: boolean = false,
  ) => {
    setChaptersOnlyMode(chaptersOnly);
    setIsBookChapterOpen(true);
  };

  return (
    <div
      className={`h-screen overflow-hidden ${isDark ? "bg-[#1a1a1a]" : "bg-[#f5f3f0]"}`}
    >
      {currentView === "verses" && selectedBook ? (
        <VerseViewer
          book={selectedBook}
          chapter={selectedChapter}
          onBack={handleBackToBooks}
          onHome={handleBackToHome}
          onNextChapter={handleNextChapter}
          onPrevChapter={handlePrevChapter}
          isDark={isDark}
          onToggleDark={() => setIsDark(!isDark)}
          currentVersion={currentVersion}
          onOpenVersions={() => setIsVersionOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenBookChapter={() => handleOpenBookChapter()}
          onOpenChapterSelector={() =>
            handleOpenBookChapter(true)
          }
          fontSize={fontSize}
          fontFamily={fontFamily}
          highlights={highlights}
          addHighlight={addHighlight}
          removeHighlight={removeHighlight}
        />
      ) : (
        <>
          <Header
            onSearchClick={() => setIsSearchOpen(true)}
            isDark={isDark}
            onToggleDark={() => setIsDark(!isDark)}
            onSettingsClick={() => setIsSettingsOpen(true)}
          />

          <main className="h-[calc(100vh-57px)] overflow-y-auto">
            <div className="max-w-[600px] mx-auto px-4 py-5">
              {currentView === "home" && (
                <ModernHome
                  onSelectBook={handleSelectBook}
                  onViewAllBooks={() => setCurrentView("books")}
                  isDark={isDark}
                />
              )}

              {currentView === "books" && (
                <BookSelector
                  onSelectBook={handleSelectBook}
                  onBack={handleBackToHome}
                  isDark={isDark}
                />
              )}
            </div>
          </main>
        </>
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        isDark={isDark}
      />

      <VersionModal
        isOpen={isVersionOpen}
        onClose={() => setIsVersionOpen(false)}
        currentVersion={currentVersion}
        onSelectVersion={setCurrentVersion}
        isDark={isDark}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        fontFamily={fontFamily}
        onFontFamilyChange={setFontFamily}
        isDark={isDark}
      />

      {selectedBook && (
        <BookChapterModal
          isOpen={isBookChapterOpen}
          onClose={() => setIsBookChapterOpen(false)}
          currentBook={selectedBook}
          currentChapter={selectedChapter}
          onSelect={handleBookChapterSelect}
          isDark={isDark}
          chaptersOnly={chaptersOnlyMode}
        />
      )}
    </div>
  );
}