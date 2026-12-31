"use client";

import { ArrowUpRight, RotateCcw, SearchX } from "lucide-react";
import type { KindFilter, ShowcaseCardItem } from "@/lib/thinkpad/catalog";
import type { Lang } from "@/lib/navigation";

export interface CatalogGridProps {
  lang: Lang;
  items: ReadonlyArray<ShowcaseCardItem>;
  kindFilter: KindFilter;
  onChangeKindFilter: (kind: KindFilter) => void;
  selectedId: string | null;
  onSelectCard: (item: ShowcaseCardItem) => void;
  onResetFilters: () => void;
  isLoading: boolean;
}

export default function CatalogGrid({
  lang,
  items,
  kindFilter,
  onChangeKindFilter,
  selectedId,
  onSelectCard,
  onResetFilters,
  isLoading,
}: CatalogGridProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);

  const tabs: ReadonlyArray<{ id: KindFilter; label: { vi: string; en: string } }> = [
    { id: "all", label: { vi: "Tất cả", en: "All" } },
    { id: "module", label: { vi: "Bài học", en: "Modules" } },
    { id: "lab", label: { vi: "Phòng Lab", en: "PD Labs" } },
    { id: "tool", label: { vi: "Công cụ", en: "Tools" } },
  ];

  return (
    <section aria-labelledby="tp-right-grid-heading" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--tp-border)] pb-3">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-[#E2231A] shrink-0"
            aria-hidden="true"
          />
          <h2
            id="tp-right-grid-heading"
            className="font-mono-label text-xs font-bold uppercase tracking-[0.08em] text-[var(--tp-text)]"
          >
            {t(
              "LỘ TRÌNH · PHYSICAL LAB · CÔNG CỤ",
              "MODULES · PHYSICAL LABS · TOOLCHAIN",
            )}
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t("Lọc theo nhóm", "Filter by group")}
        >
          {tabs.map((tab) => {
            const active = kindFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeKindFilter(tab.id)}
                className={`min-h-0 h-8 rounded-[4px] border-2 px-2.5 py-1 font-mono-label text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer whitespace-nowrap ${
                  active
                    ? "border-[var(--tp-border)] bg-[#E2231A] text-white shadow-[2px_2px_0_var(--tp-shadow)]"
                    : "border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="neo-card flex flex-col items-center justify-center gap-3 p-8 text-center"
        >
          <span
            className="inline-block h-3.5 w-3.5 rounded-full bg-[#E2231A] trackpoint-loading-dot"
            aria-hidden="true"
          />
          <p className="font-mono-label text-xs font-bold uppercase tracking-[0.08em] text-[var(--tp-text)]">
            {t("ĐANG XỬ LÝ TỆP CỤC BỘ…", "PROCESSING LOCAL FILE…")}
          </p>
        </div>
      ) : items.length === 0 ? (
        <div className="neo-card flex flex-col items-center justify-center gap-3 p-8 text-center">
          <SearchX size={28} aria-hidden="true" className="text-[var(--tp-text-muted)]" />
          <h3 className="text-lg font-extrabold uppercase tracking-[-0.02em] text-[var(--tp-text)]">
            {t("Không tìm thấy chủ đề phù hợp", "No matching topics")}
          </h3>
          <p className="max-w-sm text-sm text-[var(--tp-text-muted)]">
            {t(
              "Thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ module và phòng lab VLSI.",
              "Try another keyword or reset filters to browse all VLSI modules and labs.",
            )}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="neo-btn neo-btn-primary text-xs font-mono-label uppercase"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>{t("Xóa bộ lọc", "Clear filters")}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <article
                key={item.id}
                className={`neo-card flex flex-col justify-between gap-4 p-4 ${
                  isSelected ? "ring-2 ring-[#E2231A]" : ""
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                    <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)] whitespace-nowrap">
                      {item.tag[lang]}
                    </span>
                    {isSelected && (
                      <span
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-[var(--tp-border)] bg-[var(--tp-bg)] px-2 py-0.5 font-mono-label text-[11px] font-bold uppercase text-[var(--tp-text)]"
                        aria-label={t("Đang chọn", "Selected")}
                      >
                        <span
                          className="inline-block h-2 w-2 rounded-full bg-[#E2231A] shrink-0"
                          aria-hidden="true"
                        />
                        {t("ĐANG CHỌN", "SELECTED")}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCard(item)}
                    className="text-left bg-transparent border-0 p-0 cursor-pointer text-[var(--tp-text)] hover:text-[#E2231A]"
                  >
                    <h3 className="text-base font-extrabold uppercase leading-snug tracking-[-0.02em]">
                      {item.title[lang]}
                    </h3>
                  </button>

                  <p className="text-sm leading-relaxed text-[var(--tp-text-muted)]">
                    {item.summary[lang]}
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t-2 border-[var(--tp-border)]/20 pt-3">
                  <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.05em] tabular-nums text-[var(--tp-text)]">
                    {item.specLine}
                  </p>

                  <a
                    href={item.href}
                    onClick={() => onSelectCard(item)}
                    className="neo-btn neo-btn-secondary w-full justify-between px-3 py-2 text-xs font-mono-label uppercase tracking-[0.06em] no-underline"
                  >
                    <span>{item.ctaLabel[lang]}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
