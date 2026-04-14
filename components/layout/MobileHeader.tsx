"use client";


interface MobileHeaderProps {
  onMenuClick: () => void;
}

export default function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-theme/10 px-4 py-3 flex items-center justify-between">
      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-theme/10 rounded-lg transition"
      >
        <svg
          className="w-6 h-6 text-foreground"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
      <div className="flex items-center gap-2">
        <span className="font-bold text-foreground">Hush</span>
      </div>
      <div className="w-6" /> {/* Spacer for alignment */}
    </header>
  );
}
