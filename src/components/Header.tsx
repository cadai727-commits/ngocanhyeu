interface HeaderProps {
  brandTitle: string;
}

export function Header({ brandTitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E7E4DE] bg-[#FAF9F7]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
        >
          {brandTitle}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="flex items-center gap-6 text-sm font-medium text-[#57534E] sm:gap-7"
        >
          <a
            href="#thu-tinh"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
          >
            Thư tình
          </a>
          <a
            href="#banh-sinh-nhat"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
          >
            Thổi nến
          </a>
          <a
            href="#loi-chuc"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
          >
            Lời chúc
          </a>
        </nav>
      </div>
    </header>
  );
}
