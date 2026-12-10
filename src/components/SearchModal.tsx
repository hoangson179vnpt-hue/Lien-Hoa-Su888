import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { normalizeVietnamese } from '../utils/library';

export interface SearchEntry {
  id: string;
  kind: 'talk' | 'video' | 'sutra' | 'poem' | 'artwork';
  title: string;
  hint: string;
}

const KIND_LABEL: Record<SearchEntry['kind'], string> = {
  talk: 'Bài pháp / Truyện',
  video: 'Video',
  sutra: 'Kinh',
  poem: 'Thơ',
  artwork: 'Hình ảnh',
};

interface SearchModalProps {
  open: boolean;
  entries: SearchEntry[];
  onClose: () => void;
  onPick: (entry: SearchEntry) => void;
}

/** Tìm kiếm chung cho toàn bộ ứng dụng (không dấu cũng tìm được). */
export function SearchModal({ open, entries, onClose, onPick }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const indexed = useMemo(
    () => entries.map((e) => ({ e, key: normalizeVietnamese(`${e.title} ${e.hint}`) })),
    [entries],
  );

  const results = useMemo(() => {
    const q = normalizeVietnamese(query.trim());
    if (q.length < 2) return [];
    return indexed.filter((x) => x.key.includes(q)).slice(0, 30).map((x) => x.e);
  }, [indexed, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm trong ứng dụng"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-16"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#FBF9F5] shadow-xl">
        <div className="flex items-center gap-3 border-b border-[#E6DFD3] px-4 py-3">
          <Search className="h-4 w-4 text-[#78716C]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài pháp, truyện, kinh, thơ, video…"
            className="flex-1 bg-transparent text-base text-[#1C1917] outline-none placeholder:text-[#A8A29E]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="cursor-pointer rounded-lg p-1.5 text-[#57534E] hover:bg-[#F4EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim().length < 2 ? (
            <p className="px-4 py-6 text-sm text-[#78716C]">Gõ ít nhất 2 chữ để tìm. Không cần gõ dấu.</p>
          ) : results.length === 0 ? (
            <p className="px-4 py-6 text-sm text-[#78716C]">Không tìm thấy kết quả phù hợp.</p>
          ) : (
            <ul className="divide-y divide-[#E6DFD3]">
              {results.map((r) => (
                <li key={`${r.kind}-${r.id}`}>
                  <button
                    type="button"
                    onClick={() => onPick(r)}
                    className="block w-full cursor-pointer px-4 py-3 text-left hover:bg-[#F4EFE6]"
                  >
                    <span className="text-[11px] font-medium text-[#A16207]">{KIND_LABEL[r.kind]}</span>
                    <span className="block font-medium text-[#7A1F1F]">{r.title}</span>
                    {r.hint && <span className="block text-xs text-[#78716C]">{r.hint}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
