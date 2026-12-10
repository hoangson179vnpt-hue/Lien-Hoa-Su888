import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { href: '#trang-chu', label: 'Trang Chủ' },
  { href: '#hom-nay', label: 'Hôm Nay' },
  { href: '#bai-phap', label: 'Bài Pháp' },
  { href: '#video-phat-phap', label: 'Video' },
  { href: '#kinh-phat', label: 'Kinh Phật' },
  { href: '#tho-va-anh', label: 'Thơ & Ảnh' },
  { href: '#phat-tu-di-chua', label: 'Đi Chùa' },
];

export function Header({ savedCount, onOpenSaved, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#trang-chu"
          className="flex flex-col font-serif text-2xl font-semibold leading-tight tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78350F]"
        >
          Góc An Nhiên
          <span className="font-sans text-[10px] font-normal tracking-wide text-[#78716C]">
            Thư viện Phật pháp
          </span>
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#78350F] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78350F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm trong ứng dụng"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6DFD3] text-[#1C1917] cursor-pointer hover:bg-[#F4EFE6]"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#78350F] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#5E290B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
          >
            {savedCount > 0 ? `Tủ Đã Lưu (${savedCount})` : 'Tủ Đã Lưu'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6DFD3] text-[#1C1917] md:hidden cursor-pointer hover:bg-[#F4EFE6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E6DFD3] bg-[#FBF9F5] px-6 py-4 md:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#1C1917] hover:text-[#78350F]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSaved();
              }}
              className="mt-2 w-full rounded-lg bg-[#78350F] px-4 py-2.5 text-sm font-medium text-[#FBF9F5]"
            >
              {savedCount > 0 ? `Tủ Đã Lưu (${savedCount})` : 'Tủ Đã Lưu'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
