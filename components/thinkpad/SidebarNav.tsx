"use client";

import {
  useEffect,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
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
  collapsed: boolean;
  onToggleCollapse: () => void;
  onExpandAndFocusSearch: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface FloatingTooltip {
  text: string;
  top: number;
  left: number;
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
  collapsed,
  onToggleCollapse,
  onExpandAndFocusSearch,
  mobileOpen,
  onCloseMobile,
}: SidebarNavProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const [tooltip, setTooltip] = useState<FloatingTooltip | null>(null);

  useEffect(() => {
    if (!collapsed) {
      setTooltip(null);
    }
  }, [collapsed]);

  useEffect(() => {
    if (!tooltip) return;
    const hide = () => setTooltip(null);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, [tooltip]);

  const showTooltip = (
    e: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>,
    text: string,
    isCollapsedView: boolean,
  ) => {
    if (!isCollapsedView) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      text,
      top: rect.top + rect.height / 2,
      left: rect.right + 10,
    });
  };

  const hideTooltip = () => setTooltip(null);

  const renderSidebarBody = (isMobileDrawer: boolean) => {
    const isRail = !isMobileDrawer && collapsed;

    return (
      <div
        className={`flex h-full flex-col justify-between gap-4 ${
          isRail ? "items-center px-2 py-3" : "p-3.5"
        }`}
      >
        <div className={`flex flex-col gap-4 ${isRail ? "w-full items-center" : "w-full"}`}>
          {/* Brand Header + Collapse Toggle */}
          <div
            className={`flex w-full border-b-2 border-[var(--tp-border)] pb-3 ${
              isRail
                ? "flex-col items-center gap-2.5"
                : "items-center justify-between gap-2"
            }`}
          >
            <a
              href="#/learn"
              onClick={onCloseMobile}
              onMouseEnter={(e) => showTooltip(e, "ThinkSilicone", isRail)}
              onMouseLeave={hideTooltip}
              onFocus={(e) => showTooltip(e, "ThinkSilicone", isRail)}
              onBlur={hideTooltip}
              aria-label={isRail ? "ThinkSilicone" : undefined}
              className={`flex items-center text-[var(--tp-text)] no-underline whitespace-nowrap shrink-0 ${
                isRail ? "justify-center h-9 w-9" : "gap-2.5 min-w-0"
              }`}
              title={!isRail ? t("ThinkSilicone — Trang chủ", "ThinkSilicone — Home") : undefined}
            >
              <span
                className="inline-block h-3.5 w-3.5 rounded-full bg-[#E2231A] border border-[var(--tp-border)] shrink-0"
                aria-hidden="true"
              />
              {!isRail && (
                <span className="truncate text-lg font-black tracking-[-0.03em]">
                  ThinkSilicone
                </span>
              )}
            </a>

            {isMobileDrawer ? (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={t("Đóng menu điều hướng", "Close navigation menu")}
                className="md:hidden inline-flex h-9 w-9 min-h-0 p-0 shrink-0 items-center justify-center rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text)] shadow-[2px_2px_0_var(--tp-shadow)] cursor-pointer"
              >
                <X size={16} aria-hidden="true" className="shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  hideTooltip();
                  onToggleCollapse();
                }}
                onMouseEnter={(e) =>
                  showTooltip(
                    e,
                    t("Mở rộng (Ctrl+B)", "Expand (Ctrl+B)"),
                    isRail,
                  )
                }
                onMouseLeave={hideTooltip}
                onFocus={(e) =>
                  showTooltip(
                    e,
                    t("Mở rộng (Ctrl+B)", "Expand (Ctrl+B)"),
                    isRail,
                  )
                }
                onBlur={hideTooltip}
                aria-label={
                  isRail
                    ? t("Mở rộng thanh điều hướng", "Expand navigation sidebar")
                    : t("Thu gọn thanh điều hướng", "Collapse navigation sidebar")
                }
                aria-expanded={!isRail}
                aria-keyshortcuts="Control+B"
                className="inline-flex h-9 w-9 min-h-0 p-0 shrink-0 items-center justify-center rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text)] shadow-[2px_2px_0_var(--tp-shadow)] hover:bg-[var(--tp-surface-hover)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer"
              >
                {isRail ? (
                  <ChevronRight size={17} aria-hidden="true" className="shrink-0" />
                ) : (
                  <ChevronLeft size={17} aria-hidden="true" className="shrink-0" />
                )}
              </button>
            )}
          </div>

          {/* Search Input (Expanded) or Icon Button (Collapsed) */}
          {isRail ? (
            <button
              type="button"
              onClick={() => {
                hideTooltip();
                onExpandAndFocusSearch();
              }}
              onMouseEnter={(e) =>
                showTooltip(e, t("Tìm kiếm (Ctrl+K)", "Search (Ctrl+K)"), true)
              }
              onMouseLeave={hideTooltip}
              onFocus={(e) =>
                showTooltip(e, t("Tìm kiếm (Ctrl+K)", "Search (Ctrl+K)"), true)
              }
              onBlur={hideTooltip}
              aria-label={t("Tìm bài học và lab VLSI", "Search lessons and labs")}
              className="inline-flex h-11 w-11 min-h-0 p-0 items-center justify-center rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text)] shadow-[3px_3px_0_var(--tp-shadow)] hover:bg-[var(--tp-surface-hover)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer"
            >
              <Search size={18} aria-hidden="true" className="shrink-0" />
            </button>
          ) : (
            <div className="flex w-full flex-col gap-1.5">
              <label
                htmlFor={isMobileDrawer ? "tp-sidebar-search-mobile" : "tp-sidebar-search"}
                className="font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]"
              >
                {t("TÌM BÀI HỌC & LAB VLSI", "SEARCH LESSONS & LABS")}
              </label>
              <div className="flex items-center gap-2 rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-2.5 py-2 shadow-[3px_3px_0_var(--tp-shadow)] focus-within:ring-2 focus-within:ring-[#E2231A]">
                <Search
                  size={15}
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
          )}

          {/* Main Learning Platform Navigation */}
          <nav
            className="w-full"
            aria-label={t("Điều hướng chính", "Main navigation")}
          >
            {!isRail && (
              <p className="mb-2 font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]">
                {t("PHÂN HỆ HỌC TẬP", "LEARNING WORKSPACE")}
              </p>
            )}
            <ul className={`flex flex-col gap-1.5 list-none p-0 m-0 ${isRail ? "items-center" : ""}`}>
              {NAV_ITEMS.map((item) => {
                const active = view === item.id;
                const countValue = counts[item.id];
                const labelText = item.label[lang];
                const tooltipText = `${labelText} (${String(countValue).padStart(2, "0")})`;

                return (
                  <li key={item.id} className={isRail ? "w-full flex justify-center" : "w-full"}>
                    <a
                      href={item.href}
                      onClick={() => {
                        hideTooltip();
                        onCloseMobile();
                      }}
                      onMouseEnter={(e) => showTooltip(e, tooltipText, isRail)}
                      onMouseLeave={hideTooltip}
                      onFocus={(e) => showTooltip(e, tooltipText, isRail)}
                      onBlur={hideTooltip}
                      aria-current={active ? "page" : undefined}
                      aria-label={isRail ? labelText : undefined}
                      className={`nav-item flex min-h-[44px] items-center rounded-[6px] border-2 text-sm font-bold no-underline transition-colors ${
                        isRail
                          ? "h-11 w-11 justify-center px-0"
                          : "w-full justify-between gap-2 px-2.5 py-2"
                      } ${
                        active
                          ? "active border-[var(--tp-border)] bg-[var(--tp-surface-hover)] text-[var(--tp-text)] shadow-[3px_3px_0_var(--tp-shadow)]"
                          : "border-transparent bg-transparent text-[var(--tp-text-muted)] hover:border-[var(--tp-border)] hover:bg-[var(--tp-surface)] hover:text-[var(--tp-text)]"
                      }`}
                    >
                      <span
                        className={`flex items-center ${
                          isRail ? "justify-center" : "min-w-0 gap-2.5"
                        }`}
                      >
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] ${
                            active
                              ? "border border-[var(--tp-border)] bg-[#E2231A] text-white"
                              : ""
                          }`}
                        >
                          {renderNavIcon(item.id)}
                        </span>
                        {!isRail && (
                          <span className="truncate whitespace-nowrap">
                            {labelText}
                          </span>
                        )}
                      </span>
                      {!isRail && (
                        <span className="font-mono-label text-xs font-bold tabular-nums shrink-0 text-[var(--tp-text)]">
                          {String(countValue).padStart(2, "0")}
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Live Lesson Jump List when searching (expanded only) */}
          {!isRail && searchQuery.trim().length > 0 && (
            <div className="flex w-full flex-col gap-2 border-t-2 border-[var(--tp-border)] pt-3">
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
        <div
          className={`flex w-full flex-col gap-2 border-t-2 border-[var(--tp-border)] pt-3 ${
            isRail ? "items-center" : ""
          }`}
        >
          {isRail ? (
            <button
              type="button"
              onClick={onResetFilters}
              onMouseEnter={(e) =>
                showTooltip(
                  e,
                  t("Đặt lại tìm kiếm (Esc)", "Reset search (Esc)"),
                  true,
                )
              }
              onMouseLeave={hideTooltip}
              onFocus={(e) =>
                showTooltip(
                  e,
                  t("Đặt lại tìm kiếm (Esc)", "Reset search (Esc)"),
                  true,
                )
              }
              onBlur={hideTooltip}
              aria-label={t("Đặt lại tìm kiếm", "Reset search")}
              className="inline-flex h-11 w-11 min-h-0 p-0 items-center justify-center rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text)] shadow-[3px_3px_0_var(--tp-shadow)] hover:bg-[var(--tp-surface-hover)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer"
            >
              <RotateCcw size={17} aria-hidden="true" className="shrink-0" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onResetFilters}
                className="neo-btn neo-btn-secondary w-full justify-between px-3 py-2 text-xs uppercase tracking-[0.06em] font-mono-label"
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
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop/Tablet Collapsible Sticky Sidebar (>= 768px) */}
      <aside
        data-collapsed={collapsed ? "true" : "false"}
        className={`hidden md:block shrink-0 border-r-2 border-[var(--tp-border)] bg-[var(--tp-bg)] transition-[width] duration-200 ease-out ${
          collapsed ? "w-[72px]" : "w-[260px]"
        }`}
        aria-label={t("Thanh điều hướng trái", "Left navigation sidebar")}
      >
        <div className="sticky top-0 h-screen overflow-y-auto overflow-x-hidden">
          {renderSidebarBody(false)}
        </div>
      </aside>

      {/* Floating Unclipped Tooltip for Collapsed Rail */}
      {collapsed && tooltip && (
        <div
          role="tooltip"
          className="hidden md:block fixed z-50 pointer-events-none -translate-y-1/2 whitespace-nowrap rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface-hover)] px-2.5 py-1.5 font-mono-label text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--tp-text)] shadow-[3px_3px_0_var(--tp-shadow)]"
          style={{ top: tooltip.top, left: tooltip.left }}
        >
          {tooltip.text}
        </div>
      )}

      {/* Mobile Slide-Over Overlay Drawer (< 768px) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t("Menu điều hướng ThinkSilicone", "ThinkSilicone navigation menu")}
        >
          <div
            className="fixed inset-0 bg-black/75"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[260px] max-w-[85vw] overflow-y-auto border-r-2 border-[var(--tp-border)] bg-[var(--tp-bg)] shadow-[6px_0_0_var(--tp-shadow)]">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
