"use client";

import { useState, type ReactNode, type RefObject } from "react";
import { Check, SlidersHorizontal, X } from "lucide-react";
import type { Lang, ViewId } from "@/lib/navigation";
import SidebarNav, { type SearchLessonHit, type SidebarCounts } from "./SidebarNav";
import TopBar from "./TopBar";

export interface ThinkPadWorkspaceProps {
  lang: Lang;
  onToggleLang: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  view: ViewId;
  breadcrumbLabel: string;
  completedCount: number;
  totalExercises: number;
  counts: SidebarCounts;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  lessonHits: ReadonlyArray<SearchLessonHit>;
  onOpenLesson: (index: number) => void;
  onResetFilters: () => void;
  onTriggerUpload: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onExpandAndFocusSearch: () => void;
  mobileMenuOpen: boolean;
  onOpenMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onFocusSearch: () => void;
  children: ReactNode;
  footer: ReactNode;
}

export default function ThinkPadWorkspace({
  lang,
  onToggleLang,
  darkMode,
  onToggleDark,
  view,
  breadcrumbLabel,
  completedCount,
  totalExercises,
  counts,
  searchQuery,
  onSearchChange,
  searchInputRef,
  lessonHits,
  onOpenLesson,
  onResetFilters,
  onTriggerUpload,
  sidebarCollapsed,
  onToggleSidebar,
  onExpandAndFocusSearch,
  mobileMenuOpen,
  onOpenMobileMenu,
  onCloseMobileMenu,
  onFocusSearch,
  children,
  footer,
}: ThinkPadWorkspaceProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [flatShadows, setFlatShadows] = useState(false);

  return (
    <div
      className={`app-shell min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] ${
        flatShadows ? "neo-flat-shadows" : ""
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 neo-btn neo-btn-primary no-underline"
      >
        {t("Bỏ qua tới nội dung chính", "Skip to main content")}
      </a>

      <div className="flex min-h-screen w-full overflow-x-clip">
        <SidebarNav
          lang={lang}
          view={view}
          counts={counts}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          searchInputRef={searchInputRef}
          lessonHits={lessonHits}
          onOpenLesson={onOpenLesson}
          onResetFilters={onResetFilters}
          collapsed={sidebarCollapsed}
          onToggleCollapse={onToggleSidebar}
          onExpandAndFocusSearch={onExpandAndFocusSearch}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={onCloseMobileMenu}
        />

        <div className="workspace flex min-w-0 flex-1 flex-col">
          <TopBar
            lang={lang}
            onToggleLang={onToggleLang}
            darkMode={darkMode}
            onToggleDark={onToggleDark}
            breadcrumbLabel={breadcrumbLabel}
            completedCount={completedCount}
            totalExercises={totalExercises}
            onOpenMobileMenu={onOpenMobileMenu}
            onFocusSearch={onFocusSearch}
            onTriggerUpload={onTriggerUpload}
            settingsOpen={settingsOpen}
            onToggleSettings={() => setSettingsOpen((prev) => !prev)}
          />

          {settingsOpen && (
            <div
              role="region"
              aria-label={t("Bảng cài đặt giao diện", "Interface settings")}
              className="border-b-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-4 py-3.5 sm:px-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <SlidersHorizontal size={16} aria-hidden="true" />
                  <span className="font-mono-label text-xs font-bold uppercase tracking-[0.08em]">
                    {t("TÙY CHỈNH NEO-BRUTALISM", "NEO-BRUTALISM SETTINGS")}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    aria-pressed={flatShadows}
                    onClick={() => setFlatShadows((prev) => !prev)}
                    className="neo-btn neo-btn-secondary min-h-[38px] px-3 py-1.5 text-xs font-mono-label uppercase"
                  >
                    {flatShadows && <Check size={14} aria-hidden="true" />}
                    <span>
                      {t("Thu gọn bóng đổ (2px)", "Compact hard shadows (2px)")}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    aria-label={t("Đóng cài đặt", "Close settings")}
                    className="inline-flex h-9 w-9 min-h-0 p-0 items-center justify-center rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-bg)] text-[var(--tp-text)] cursor-pointer"
                  >
                    <X size={16} aria-hidden="true" className="shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <main id="main" className="flex-1 min-w-0 px-3 py-4 sm:px-5 sm:py-5 lg:px-6">
            <div className="mx-auto w-full max-w-[1200px] min-w-0">{children}</div>
          </main>

          {footer}
        </div>
      </div>
    </div>
  );
}
