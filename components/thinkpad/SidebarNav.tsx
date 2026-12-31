"use client";

import type { MouseEvent, ReactNode, RefObject } from "react";
import {
  BookOpen,
  Code2,
  Cpu,
  FlaskConical,
  Layers,
  Library,
  RotateCcw,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { NAV_ITEMS, type Lang, type ViewId } from "@/lib/navigation";

export interface SidebarCounts {
  learn: number;
  lab: number;
  exercises: number;
  examples: number;
  physical: number;
  resources: number;
}

export interface SearchLessonHit {
  index: number;
  id: string;
  title: { vi: string; en: string };
}

export interface SidebarNavProps {
  lang: Lang;
  view: ViewId;
  counts: SidebarCounts;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  lessonHits: ReadonlyArray<SearchLessonHit>;
  onOpenLesson: (index: number) => void;
  onResetFilters: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function isUnmodifiedLeftClick(e: MouseEvent<HTMLAnchorElement>) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

function renderNavIcon(id: Exclude<ViewId, "credits">): ReactNode {
  switch (id) {
    case "learn":
      return <BookOpen size={16} aria-hidden="true" className="shrink-0" />;
    case "lab":
      return <Terminal size={16} aria-hidden="true" className="shrink-0" />;
    case "exercises":
      return <FlaskConical size={16} aria-hidden="true" className="shrink-0" />;
    case "examples":
      return <Code2 size={16} aria-hidden="true" className="shrink-0" />;
    case "physical":
      return <Cpu size={16} aria-hidden="true" className="shrink-0" />;
    case "resources":
      return <Library size={16} aria-hidden="true" className="shrink-0" />;
  }
}

export default function SidebarNav({
  lang,
  view,
  counts,
  searchQuery,
  onSearchChange,
  searchInputRef,
  lessonHits,
  onOpenLesson,
  onResetFilters,
  mobileOpen,
  onCloseMobile,
}: SidebarNavProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);

  const renderSidebarBody = (isMobileDrawer: boolean) => (
    <div className="flex h-full flex-col justify-between gap-6 p-4">
      <div className="flex flex-col gap-5">
        {/* Brand Header */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--tp-border)] pb-4">
          <a
            href="#/learn"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 text-[var(--tp-text)] no-underline whitespace-nowrap shrink-0"
            title={t("ThinkSilicone — Trang chủ", "ThinkSilicone — Home")}
          >
            <span
              className="inline-block h-3 w-3 rounded-full bg-[#E2231A] border border-[var(--tp-border)] shrink-0"
              aria-hidden="true"
            />
            <span className="text-lg font-black tracking-[-0.03em]">
              ThinkSilicone
            </span>
          </a>

          {isMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label={t("Đóng menu điều hướng", "Close navigation menu")}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text)] cursor-pointer"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Single-line Ctrl+K Search */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor={isMobileDrawer ? "tp-sidebar-search-mobile" : "tp-sidebar-search"}
            className="font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]"
          >
            {t("TÌM BÀI HỌC & LAB VLSI", "SEARCH LESSONS & LABS")}
          </label>
          <div className="flex items-center gap-2 rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-3 py-2 shadow-[3px_3px_0_var(--tp-shadow)] focus-within:ring-2 focus-within:ring-[#E2231A]">
            <Search
              size={16}
              aria-hidden="true"
              className="shrink-0 text-[var(--tp-text-muted)]"
            />
            <input
              ref={isMobileDrawer ? undefined : searchInputRef}
              id={isMobileDrawer ? "tp-sidebar-search-mobile" : "tp-sidebar-search"}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t("Tìm kiếm…", "Search…")}
              className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[var(--tp-text)] placeholder:text-[var(--tp-text-muted)] focus:outline-none"
            />
            <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
              <kbd className="neo-keycap">Ctrl</kbd>
              <kbd className="neo-keycap">K</kbd>
            </span>
          </div>
        </div>

        {/* Main Learning Platform Navigation */}
        <nav aria-label={t("Điều hướng chính", "Main navigation")}>
          <p className="mb-2 font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]">
            {t("PHÂN HỆ HỌC TẬP", "LEARNING WORKSPACE")}
          </p>
          <ul className="flex flex-col gap-2 list-none p-0 m-0">
            {NAV_ITEMS.map((item) => {
              const active = view === item.id;
              const countValue = counts[item.id];
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={onCloseMobile}
                    aria-current={active ? "page" : undefined}
                    className={`nav-item flex w-full min-h-[44px] items-center justify-between gap-2 rounded-[6px] border-2 px-3 py-2 text-left text-sm font-bold no-underline transition-transform ${
                      active
                        ? "active border-[var(--tp-border)] bg-[var(--tp-surface-hover)] text-[var(--tp-text)] shadow-[4px_4px_0_var(--tp-shadow)]"
                        : "border-transparent bg-transparent text-[var(--tp-text-muted)] hover:border-[var(--tp-border)] hover:bg-[var(--tp-surface)] hover:text-[var(--tp-text)]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {active ? (
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full bg-[#E2231A] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        renderNavIcon(item.id)
                      )}
                      <span className="truncate whitespace-nowrap">
                        {item.label[lang]}
                      </span>
                    </span>
                    <span className="font-mono-label text-xs font-bold tabular-nums shrink-0 text-[var(--tp-text)]">
                      {String(countValue).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Live Lesson Jump List when searching */}
        {searchQuery.trim().length > 0 && (
          <div className="flex flex-col gap-2 border-t-2 border-[var(--tp-border)] pt-3">
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]">
              {t("BÀI HỌC KHỚP TỪ KHÓA", "MATCHING LESSONS")} ({lessonHits.length})
            </p>
            {lessonHits.length === 0 ? (
              <p className="text-xs text-[var(--tp-text-muted)]">
                {t("Không có bài học phù hợp.", "No matching lessons.")}
              </p>
            ) : (
              <ul className="flex flex-col gap-1.5 list-none p-0 m-0 max-h-48 overflow-y-auto">
                {lessonHits.slice(0, 6).map((hit) => (
                  <li key={hit.id}>
                    <a
                      href={`#/learn/${hit.id}`}
                      onClick={(e) => {
                        if (isUnmodifiedLeftClick(e)) {
                          e.preventDefault();
                          onOpenLesson(hit.index);
                          onCloseMobile();
                        }
                      }}
                      className="flex items-center gap-2 rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--tp-text)] no-underline hover:bg-[var(--tp-surface-hover)]"
                    >
                      <Layers size={13} aria-hidden="true" className="shrink-0 text-[#E2231A]" />
                      <span className="truncate">
                        L{String(hit.index + 1).padStart(2, "0")} · {hit.title[lang]}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-col gap-2.5 border-t-2 border-[var(--tp-border)] pt-4">
        <button
          type="button"
          onClick={onResetFilters}
          className="neo-btn neo-btn-secondary w-full justify-between text-xs uppercase tracking-[0.06em] font-mono-label"
        >
          <span className="flex items-center gap-2 whitespace-nowrap">
            <RotateCcw size={14} aria-hidden="true" />
            {t("Đặt lại tìm kiếm", "Reset search")}
          </span>
          <kbd className="neo-keycap">Esc</kbd>
        </button>
        <p className="font-mono-label text-[11px] leading-relaxed text-[var(--tp-text-muted)]">
          {t(
            "Verilog & Yosys WASM chạy cục bộ trên trình duyệt.",
            "Verilog & Yosys WASM run locally on your device.",
          )}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className="hidden lg:block w-[288px] shrink-0 border-r-2 border-[var(--tp-border)] bg-[var(--tp-bg)]"
        aria-label={t("Thanh điều hướng trái", "Left navigation sidebar")}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">
          {renderSidebarBody(false)}
        </div>
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t("Menu điều hướng ThinkSilicone", "ThinkSilicone navigation menu")}
        >
          <div
            className="fixed inset-0 bg-black/75"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[288px] max-w-[85vw] overflow-y-auto border-r-2 border-[var(--tp-border)] bg-[var(--tp-bg)] shadow-[6px_0_0_var(--tp-shadow)]">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
