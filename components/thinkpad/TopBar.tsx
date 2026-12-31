"use client";

import { ChevronRight, Menu, Moon, Settings, Sun } from "lucide-react";
import type { Lang } from "@/lib/navigation";

export interface TopBarProps {
  lang: Lang;
  onToggleLang: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  breadcrumbLabel: string;
  completedCount: number;
  totalExercises: number;
  onOpenMobileMenu: () => void;
  onFocusSearch: () => void;
  onTriggerUpload: () => void;
  settingsOpen: boolean;
  onToggleSettings: () => void;
}

export default function TopBar({
  lang,
  onToggleLang,
  darkMode,
  onToggleDark,
  breadcrumbLabel,
  completedCount,
  totalExercises,
  onOpenMobileMenu,
  onFocusSearch,
  onTriggerUpload,
  settingsOpen,
  onToggleSettings,
}: TopBarProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[var(--tp-border)] bg-[var(--tp-bg)] px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Mobile Drawer Button + Breadcrumb Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={t("Mở menu điều hướng", "Open navigation menu")}
            className="lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-text)] shadow-[3px_3px_0_var(--tp-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer"
          >
            <Menu size={20} aria-hidden="true" />
          </button>

          <div className="flex min-w-0 items-center gap-2 font-mono-label text-xs sm:text-sm font-bold uppercase tracking-[0.08em] text-[var(--tp-text)]">
            <span
              className="hidden sm:inline-block h-2.5 w-2.5 rounded-full bg-[#E2231A] shrink-0"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">ThinkSilicone</span>
            <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[var(--tp-text-muted)]" />
            <span className="truncate whitespace-nowrap">{breadcrumbLabel}</span>
          </div>
        </div>

        {/* Center: Keycap Shortcuts (desktop xl+) */}
        <div
          className="hidden xl:flex items-center gap-4 text-xs text-[var(--tp-text-muted)]"
          aria-label={t("Phím tắt thao tác nhanh", "Keyboard shortcuts")}
        >
          <button
            type="button"
            onClick={onFocusSearch}
            className="inline-flex items-center gap-1.5 font-mono-label text-xs text-[var(--tp-text-muted)] hover:text-[var(--tp-text)] cursor-pointer whitespace-nowrap"
          >
            <kbd className="neo-keycap">Ctrl</kbd>
            <kbd className="neo-keycap">K</kbd>
            <span>{t("tìm kiếm", "search")}</span>
          </button>
          <button
            type="button"
            onClick={onTriggerUpload}
            className="inline-flex items-center gap-1.5 font-mono-label text-xs text-[var(--tp-text-muted)] hover:text-[var(--tp-text)] cursor-pointer whitespace-nowrap"
          >
            <kbd className="neo-keycap">Ctrl</kbd>
            <kbd className="neo-keycap">O</kbd>
            <span>{t("nạp .sv / ảnh", "load .sv / photo")}</span>
          </button>
        </div>

        {/* Right: Exercise Progress + VI/EN + Dark/Light + Settings */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            className="hidden sm:flex flex-col justify-center min-w-[96px] rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-2.5 py-1.5"
            title={t(
              "Tiến độ bài thực hành lưu trên thiết bị",
              "Exercise progress stored on this device",
            )}
          >
            <div className="flex items-center justify-between gap-2 font-mono-label text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--tp-text)]">
              <span>{t("BÀI TẬP", "TASKS")}</span>
              <span className="tabular-nums">
                {completedCount}/{totalExercises}
              </span>
            </div>
            <progress
              aria-label={t("Tiến độ bài tập", "Exercise progress")}
              value={completedCount}
              max={totalExercises}
              className="mt-1 h-1.5 w-full"
            />
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={`VI / EN · Switch language (${lang.toUpperCase()})`}
            className="inline-flex min-h-[44px] items-center rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-2.5 font-mono-label text-xs font-bold uppercase tracking-[0.06em] shadow-[3px_3px_0_var(--tp-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span
              className={`px-1.5 py-0.5 rounded-[4px] ${
                lang === "vi"
                  ? "bg-[#E2231A] text-white"
                  : "text-[var(--tp-text-muted)]"
              }`}
            >
              VI
            </span>
            <span className="px-1 text-[var(--tp-text-muted)]" aria-hidden="true">
              /
            </span>
            <span
              className={`px-1.5 py-0.5 rounded-[4px] ${
                lang === "en"
                  ? "bg-[#E2231A] text-white"
                  : "text-[var(--tp-text-muted)]"
              }`}
            >
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={
              darkMode
                ? t("TỐI · Chuyển sang giao diện sáng", "DARK · Switch to light mode")
                : t("SÁNG · Chuyển sang giao diện tối", "LIGHT · Switch to dark mode")
            }
            aria-pressed={darkMode}
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border-2 border-[var(--tp-border)] bg-[var(--tp-surface)] px-2.5 text-[var(--tp-text)] shadow-[3px_3px_0_var(--tp-shadow)] hover:bg-[var(--tp-surface-hover)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer whitespace-nowrap shrink-0"
          >
            {darkMode ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
            <span className="hidden sm:inline font-mono-label text-xs font-bold uppercase">
              {darkMode ? t("TỐI", "DARK") : t("SÁNG", "LIGHT")}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSettings}
            aria-label={t("Mở cài đặt giao diện", "Open interface settings")}
            aria-expanded={settingsOpen}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[6px] border-2 border-[var(--tp-border)] shadow-[3px_3px_0_var(--tp-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--tp-shadow)] cursor-pointer shrink-0 ${
              settingsOpen
                ? "bg-[#E2231A] text-white"
                : "bg-[var(--tp-surface)] text-[var(--tp-text)] hover:bg-[var(--tp-surface-hover)]"
            }`}
          >
            <Settings size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
