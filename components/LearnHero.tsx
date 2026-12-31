"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import {
  SHOWCASE_ITEMS,
  filterShowcaseItems,
  type KindFilter,
  type ShowcaseCardItem,
} from "@/lib/thinkpad/catalog";
import type { Lang } from "@/lib/navigation";
import ActionDropZone, { type DropZoneState } from "./thinkpad/ActionDropZone";
import CatalogGrid from "./thinkpad/CatalogGrid";
import HeroSection from "./thinkpad/HeroSection";

type Text = { vi: string; en: string };
type Module = { id: string; title: Text };
type LessonSummary = { id: string; module: string; title: Text };

function isUnmodifiedLeftClick(e: MouseEvent<HTMLAnchorElement>) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

export default function LearnHero({
  lang,
  modules,
  lessons,
  currentModule,
  done,
  exerciseCount,
  onOpenLesson,
  searchQuery,
  onResetFilters,
  heroImageUrl,
  heroImageName,
  onTriggerUpload,
  onClearPhoto,
  dropState,
  dropMessage,
  onChangeDemoState,
  onSelectFile,
}: {
  lang: Lang;
  modules: Module[];
  lessons: LessonSummary[];
  currentModule: string;
  done: number[];
  exerciseCount: number;
  onOpenLesson: (index: number) => void;
  searchQuery: string;
  onResetFilters: () => void;
  heroImageUrl: string | null;
  heroImageName: string | null;
  onTriggerUpload: () => void;
  onClearPhoto: () => void;
  dropState: DropZoneState;
  dropMessage: string;
  onChangeDemoState: (next: DropZoneState) => void;
  onSelectFile: (file: File) => void;
}) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() => ({
    [currentModule]: true,
  }));
  const [kindFilter, setKindFilter] = useState<KindFilter>("all");
  const [selectedCard, setSelectedCard] = useState<ShowcaseCardItem>(SHOWCASE_ITEMS[0]);

  useEffect(() => {
    setOpenModules((prev) =>
      prev[currentModule] ? prev : { ...prev, [currentModule]: true },
    );
  }, [currentModule]);

  const filteredItems = useMemo(
    () =>
      filterShowcaseItems(SHOWCASE_ITEMS, {
        kind: kindFilter,
        query: searchQuery,
      }),
    [kindFilter, searchQuery],
  );

  const defaultDropDescription = t(
    "Kéo thả tệp Verilog (.sv / .v) để mở ngay trong Playground, hoặc nạp ảnh thiết bị vào khung Hero 16:10.",
    "Drop a Verilog (.sv / .v) file to open it in Playground, or load a device photo into the 16:10 Hero frame.",
  );

  return (
    <>
      <div className="hero grid grid-cols-1 gap-6 pb-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.95fr)] xl:items-start">
        {/* Main Column */}
        <div className="flex min-w-0 flex-col gap-5">
          <HeroSection
            lang={lang}
            firstLessonId={lessons[0]?.id || "binary"}
            moduleCount={modules.length}
            lessonCount={lessons.length}
            exerciseCount={exerciseCount}
            heroImageUrl={heroImageUrl}
            heroImageName={heroImageName}
            onOpenFirstLesson={() => onOpenLesson(0)}
            onTriggerPhotoUpload={onTriggerUpload}
            onClearPhoto={onClearPhoto}
          />

          <ActionDropZone
            lang={lang}
            state={dropState}
            statusMessage={dropMessage || defaultDropDescription}
            onChangeDemoState={onChangeDemoState}
            onSelectFile={onSelectFile}
            onTriggerFilePicker={onTriggerUpload}
          />
        </div>

        {/* Right Column: 2-Column Showcase Grid + Inspector */}
        <div className="flex min-w-0 flex-col gap-6">
          <CatalogGrid
            lang={lang}
            items={filteredItems}
            kindFilter={kindFilter}
            onChangeKindFilter={setKindFilter}
            selectedId={selectedCard.id}
            onSelectCard={setSelectedCard}
            onResetFilters={() => {
              setKindFilter("all");
              onResetFilters();
            }}
            isLoading={dropState === "loading"}
          />

          <aside
            aria-label={t("Chi tiết mục đang chọn", "Selected topic details")}
            className="neo-card p-5"
          >
            <div className="flex items-start justify-between gap-3 border-b-2 border-[var(--tp-border)] pb-3">
              <div>
                <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]">
                  {t("CHI TIẾT NỘI DUNG", "MODULE HIGHLIGHTS")}
                </span>
                <h3 className="mt-1 text-lg font-black uppercase tracking-[-0.02em] text-[var(--tp-text)]">
                  {selectedCard.title[lang]}
                </h3>
              </div>
              <span className="font-mono-label rounded-[4px] border-2 border-[var(--tp-border)] bg-[var(--tp-bg)] px-2 py-1 text-[11px] font-bold uppercase text-[var(--tp-text)]">
                {selectedCard.tag[lang]}
              </span>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5 list-none p-0 m-0">
              {selectedCard.details[lang].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--tp-text)]"
                >
                  <span
                    className="mt-2 inline-block h-2 w-2 rounded-full bg-[#E2231A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>

      {/* Preserved Curriculum Section */}
      <section className="editorial-section curriculum-section">
        <div className="editorial-label">
          <span className="section-index">§2</span>
          <h2>{t("Lộ trình của bạn", "Your learning path")}</h2>
          <span className="section-description">
            {t(
              "Học theo thứ tự hoặc chọn một chủ đề",
              "Follow the path or explore a topic",
            )}
          </span>
        </div>
        <div className="module-row">
          {modules.map((m, i) => {
            const items = lessons
              .map((l, index) => ({ ...l, index }))
              .filter((l) => l.module === m.id);
            const count = items.filter((l) => done.includes(l.index)).length;
            const isOpen = Boolean(openModules[m.id]);
            return (
              <details className="module-accordion" key={m.id} open={isOpen}>
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenModules((prev) => ({
                      ...prev,
                      [m.id]: !prev[m.id],
                    }));
                  }}
                >
                  <span className="module-number">
                    {String(i + 1).padStart(2, "0")} /
                  </span>
                  <strong>{m.title[lang]}</strong>
                  <span>
                    {count === items.length
                      ? t("Hoàn thành", "Complete")
                      : count
                        ? t("Đang học", "In progress")
                        : t("Chưa bắt đầu", "Not started")}{" "}
                    · {items.length} {t("bài", "lessons")} · {items.length * 10}{" "}
                    {t("phút ước tính", "min estimated")}
                  </span>
                </summary>
                <a
                  className="secondary-button"
                  href={`#/learn/${
                    (items.find((l) => !done.includes(l.index)) ?? items[0]).id
                  }`}
                  onClick={(e) => {
                    if (isUnmodifiedLeftClick(e)) {
                      e.preventDefault();
                      onOpenLesson(
                        items.find((l) => !done.includes(l.index))?.index ??
                          items[0].index,
                      );
                    }
                  }}
                >
                  {t("Tiếp tục học", "Continue learning")}
                </a>
                {items.map((l) => (
                  <a
                    className="lesson-link"
                    key={l.index}
                    href={`#/learn/${l.id}`}
                    onClick={(e) => {
                      if (isUnmodifiedLeftClick(e)) {
                        e.preventDefault();
                        onOpenLesson(l.index);
                      }
                    }}
                  >
                    <span>
                      {done.includes(l.index) ? "☑" : "□"} L
                      {String(l.index + 1).padStart(2, "0")}
                    </span>
                    {l.title[lang]}
                  </a>
                ))}
              </details>
            );
          })}
        </div>
      </section>
    </>
  );
}
