"use client";

import type { MouseEvent } from "react";
import { ArrowRight, Cpu, ImagePlus, Terminal, Trash2 } from "lucide-react";
import TimingDiagram from "@/components/TimingDiagram";
import type { Lang } from "@/lib/navigation";

function isUnmodifiedLeftClick(e: MouseEvent<HTMLAnchorElement>) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

export interface HeroSectionProps {
  lang: Lang;
  firstLessonId: string;
  moduleCount: number;
  lessonCount: number;
  exerciseCount: number;
  heroImageUrl: string | null;
  heroImageName: string | null;
  onOpenFirstLesson: () => void;
  onTriggerPhotoUpload: () => void;
  onClearPhoto: () => void;
}

export default function HeroSection({
  lang,
  firstLessonId,
  moduleCount,
  lessonCount,
  exerciseCount,
  heroImageUrl,
  heroImageName,
  onOpenFirstLesson,
  onTriggerPhotoUpload,
  onClearPhoto,
}: HeroSectionProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);

  return (
    <section
      aria-labelledby="tp-hero-heading"
      className="flex flex-col gap-5"
    >
      {/* Eyebrow with TrackPoint red dot */}
      <div className="flex items-start gap-2.5 font-mono-label text-xs font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]">
        <span
          className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#E2231A] shrink-0"
          aria-hidden="true"
        />
        <span>
          {t(
            "§1 · PHÒNG THỰC HÀNH SỐ · CHẠY WASM TRONG TRÌNH DUYỆT",
            "§1 · DIGITAL DESIGN LAB · LOCAL WASM TOOLCHAIN",
          )}
        </span>
      </div>

      {/* Ultra-bold Uppercase Headline with VLSI on tilted -2deg red block */}
      <h1
        id="tp-hero-heading"
        className="w-full max-w-full text-[clamp(36px,5vw,68px)] font-black uppercase leading-[1.28] tracking-[-0.02em] text-[var(--tp-text)] break-normal [overflow-wrap:normal]"
      >
        {t("HỌC THIẾT KẾ", "LEARN")}{" "}
        <span className="mx-1 my-1 inline-block -rotate-2 rounded-[6px] border-2 border-[var(--tp-border)] bg-[#E2231A] px-3 py-0.5 leading-[1.08] text-white shadow-[5px_5px_0_var(--tp-shadow)] align-baseline whitespace-nowrap">
          VLSI
        </span>{" "}
        <span className="inline">{t("BẰNG MẠCH THẬT.", "BY RUNNING CIRCUITS.")}</span>
      </h1>

      {/* Learning Summary + Tabular Metadata */}
      <p className="max-w-[62ch] text-base leading-relaxed text-[var(--tp-text-muted)]">
        {t(
          `Viết Verilog, mô phỏng waveform và tổng hợp mạch ngay trong trình duyệt. ${lessonCount} bài học, ${exerciseCount} bài thực hành.`,
          `Write Verilog, simulate waveforms, and synthesize hardware in your browser. ${lessonCount} lessons, ${exerciseCount} exercises.`,
        )}
      </p>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y-2 border-[var(--tp-border)] py-2.5 font-mono-label text-xs font-bold uppercase tracking-[0.08em] tabular-nums text-[var(--tp-text)]">
        <span>
          {moduleCount} {t("MODULE", "MODULES")}
        </span>
        <span aria-hidden="true" className="text-[var(--tp-text-muted)]">
          ·
        </span>
        <span>
          {lessonCount} {t("BÀI HỌC", "LESSONS")}
        </span>
        <span aria-hidden="true" className="text-[var(--tp-text-muted)]">
          ·
        </span>
        <span>
          {exerciseCount} {t("BÀI THỰC HÀNH", "EXERCISES")}
        </span>
      </div>

      {/* Primary + Secondary CTAs */}
      <div className="flex flex-wrap items-center gap-3.5">
        <a
          href={`#/learn/${firstLessonId}`}
          onClick={(e) => {
            if (isUnmodifiedLeftClick(e)) {
              e.preventDefault();
              onOpenFirstLesson();
            }
          }}
          className="neo-btn neo-btn-primary text-sm sm:text-base no-underline"
        >
          <span>{t("Vào bài 1", "Start lesson 1")}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </a>

        <a
          href="#/lab"
          className="neo-btn neo-btn-secondary text-sm sm:text-base no-underline"
        >
          <Terminal size={17} aria-hidden="true" />
          <span>{t("Mở Playground", "Open Playground")}</span>
        </a>

        <a
          href="#/physical"
          className="neo-btn neo-btn-secondary text-sm sm:text-base no-underline"
        >
          <Cpu size={17} aria-hidden="true" />
          <span>Physical Design</span>
        </a>
      </div>

      {/* 16:10 Hero Media Frame: Live D-Flip-Flop Chronogram or User Hardware Photo */}
      <figure className="neo-card overflow-hidden p-3 sm:p-4 min-w-0">
        <div className="relative flex min-h-[220px] sm:aspect-[16/10] w-full min-w-0 flex-col justify-between overflow-hidden rounded-[4px] border-2 border-[var(--tp-border)] bg-[#161616] text-[#E6E2DA]">
          {heroImageUrl ? (
            <>
              <img
                src={heroImageUrl}
                alt={
                  heroImageName
                    ? `Hardware preview (${heroImageName})`
                    : t("Ảnh thiết bị phần cứng góc 3/4", "Hardware 3/4 preview photo")
                }
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute right-3 top-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={onTriggerPhotoUpload}
                  className="neo-btn neo-btn-dark min-h-[38px] px-3 py-1.5 text-xs font-mono-label uppercase"
                >
                  <ImagePlus size={14} aria-hidden="true" />
                  <span>{t("Đổi ảnh", "Replace")}</span>
                </button>
                <button
                  type="button"
                  onClick={onClearPhoto}
                  aria-label={t("Quay lại sơ đồ xung", "Return to timing diagram")}
                  className="neo-btn neo-btn-dark min-h-[38px] px-2.5 py-1.5 text-xs"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#E6E2DA]">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full bg-[#E2231A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {t(
                      "CHRONOGRAM 16:10 · D FLIP-FLOP (D = ¬Q)",
                      "16:10 CHRONOGRAM · D FLIP-FLOP (D = ¬Q)",
                    )}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onTriggerPhotoUpload}
                  className="neo-btn neo-btn-dark min-h-[36px] px-2.5 py-1 text-[11px] font-mono-label uppercase tracking-[0.06em]"
                >
                  <ImagePlus size={13} aria-hidden="true" />
                  <span>{t("Gắn ảnh thiết bị", "Attach Photo")}</span>
                </button>
              </div>

              <div className="my-auto w-full min-w-0 py-1 overflow-hidden">
                <TimingDiagram embeddedInHero />
              </div>

              <div className="flex items-center justify-between gap-2 font-mono-label text-[10px] font-bold uppercase tracking-[0.08em] text-[#AAA7A0]">
                <span>FIG. 01 · CLK / RST / Q · RESET ĐỒNG BỘ</span>
                <span className="tabular-nums">640 × 400 · 16:10</span>
              </div>
            </div>
          )}
        </div>

        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--tp-text-muted)]">
          <span>
            {heroImageName
              ? `${t("ẢNH ĐANG HIỂN THỊ", "ACTIVE PHOTO")}: ${heroImageName}`
              : t(
                  "KHUNG HERO 16:10 · SƠ ĐỒ XUNG THỜI GIAN THỰC",
                  "16:10 HERO FRAME · LIVE TIMING CHRONOGRAM",
                )}
          </span>
          <span className="tabular-nums">WASM READY</span>
        </figcaption>
      </figure>
    </section>
  );
}
