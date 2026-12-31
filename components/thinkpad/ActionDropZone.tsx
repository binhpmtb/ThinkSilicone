"use client";

import { useState, type DragEvent } from "react";
import { AlertTriangle, CheckCircle2, FileUp, FolderOpen, RefreshCw } from "lucide-react";
import type { Lang } from "@/lib/navigation";

export type DropZoneState = "idle" | "loading" | "success" | "empty" | "error" | "disabled";

export interface ActionDropZoneProps {
  lang: Lang;
  state: DropZoneState;
  statusMessage: string;
  onChangeDemoState: (next: DropZoneState) => void;
  onSelectFile: (file: File) => void;
  onTriggerFilePicker: () => void;
}

export default function ActionDropZone({
  lang,
  state,
  statusMessage,
  onChangeDemoState,
  onSelectFile,
  onTriggerFilePicker,
}: ActionDropZoneProps) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const [dragActive, setDragActive] = useState(false);

  const isDisabled = state === "disabled";
  const isLoading = state === "loading";

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (isDisabled || isLoading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onSelectFile(file);
    }
  };

  const stateBadges: ReadonlyArray<{ id: DropZoneState; label: { vi: string; en: string } }> = [
    { id: "idle", label: { vi: "Sẵn sàng", en: "Ready" } },
    { id: "loading", label: { vi: "Đang tải", en: "Loading" } },
    { id: "empty", label: { vi: "Trống", en: "Empty" } },
    { id: "error", label: { vi: "Lỗi", en: "Error" } },
    { id: "disabled", label: { vi: "Khóa", en: "Disabled" } },
  ];

  return (
    <section
      aria-labelledby="tp-red-cta-heading"
      onDragOver={(e) => {
        e.preventDefault();
        if (!isDisabled && !isLoading) setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      className={`neo-red-block p-5 sm:p-6 transition-transform ${
        dragActive ? "-translate-x-0.5 -translate-y-0.5" : ""
      } ${isDisabled ? "opacity-65" : ""}`}
    >
      {/* Top Row: TrackPoint label + State selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-[4px] border-2 border-white bg-[#161616] px-2.5 py-1 font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-white">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full bg-[#E2231A] ${
              isLoading ? "trackpoint-loading-dot" : ""
            }`}
            aria-hidden="true"
          />
          <span>{t("HÀNH ĐỘNG NHANH · NẠP VERILOG / ẢNH", "QUICK ACTION · LOAD VERILOG / ASSET")}</span>
        </span>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t("Kiểm tra các trạng thái giao diện", "Preview UI states")}
        >
          {stateBadges.map((item) => {
            const active = state === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeDemoState(item.id)}
                className={`min-h-[32px] rounded-[4px] border-2 px-2 py-1 font-mono-label text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer whitespace-nowrap ${
                  active
                    ? "border-white bg-[#161616] text-white"
                    : "border-white bg-transparent text-white hover:bg-black/25"
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h2
            id="tp-red-cta-heading"
            className="text-xl sm:text-2xl font-black uppercase tracking-[-0.015em] text-white"
          >
            {isLoading
              ? t("ĐANG ĐỌC TỆP ĐẦU VÀO…", "READING INPUT ASSET…")
              : state === "error"
                ? t("ĐỊNH DẠNG TỆP CHƯA HỢP LỆ", "UNABLE TO LOAD INPUT FILE")
                : state === "empty"
                  ? t("CHƯA CÓ TỆP NÀO ĐƯỢC CHỌN", "NO FILE LOADED YET")
                  : state === "disabled"
                    ? t("KHU VỰC NẠP TẠM KHÓA", "DROP ZONE DISABLED")
                    : t("THẢ MÃ .SV / .V HOẶC ẢNH LAB", "DROP .SV / .V CODE OR LAB IMAGE")}
          </h2>

          <p className="max-w-[54ch] text-sm font-medium leading-relaxed text-white">
            {statusMessage}
          </p>
        </div>

        <button
          type="button"
          disabled={isDisabled || isLoading}
          onClick={onTriggerFilePicker}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-[6px] border-2 border-white bg-[#161616] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.04em] text-white shadow-[4px_4px_0_#161616] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#161616] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
        >
          {isLoading ? (
            <>
              <span
                className="inline-block h-3 w-3 rounded-full bg-[#E2231A] trackpoint-loading-dot"
                aria-hidden="true"
              />
              <span>{t("ĐANG XỬ LÝ", "LOADING")}</span>
            </>
          ) : state === "error" ? (
            <>
              <RefreshCw size={16} aria-hidden="true" />
              <span>{t("THỬ CHỌN LẠI", "RETRY FILE")}</span>
            </>
          ) : (
            <>
              <FolderOpen size={17} aria-hidden="true" />
              <span>{t("CHỌN TỆP (CTRL+O)", "CHOOSE FILE")}</span>
            </>
          )}
        </button>
      </div>

      {/* Status Bar */}
      <div
        role="status"
        aria-live="polite"
        className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border-2 border-white/90 bg-[#161616] px-3.5 py-2.5 text-xs text-white"
      >
        <div className="flex items-center gap-2 font-mono-label font-bold uppercase tracking-[0.06em]">
          {state === "error" ? (
            <AlertTriangle size={15} aria-hidden="true" className="text-[#E2231A]" />
          ) : state === "success" ? (
            <CheckCircle2 size={15} aria-hidden="true" className="text-white" />
          ) : (
            <FileUp size={15} aria-hidden="true" className="text-white" />
          )}
          <span>
            {state === "idle" &&
              t(
                "TRẠNG THÁI: SẴN SÀNG NHẬN .SV / .V / JSON / PNG",
                "STATUS: READY FOR .SV / .V / JSON / PNG",
              )}
            {state === "loading" &&
              t("TRẠNG THÁI: ĐANG NẠP TỆP CỤC BỘ", "STATUS: READING LOCAL FILE")}
            {state === "success" &&
              t("TRẠNG THÁI: NẠP THÀNH CÔNG", "STATUS: FILE LOADED")}
            {state === "empty" &&
              t(
                "TRẠNG THÁI: DANH SÁCH TRỐNG — CHỜ NGƯỜI DÙNG CHỌN",
                "STATUS: EMPTY — AWAITING INPUT",
              )}
            {state === "error" &&
              t(
                "TRẠNG THÁI: LỖI ĐỊNH DẠNG HOẶC TỆP RỖNG",
                "STATUS: INVALID OR EMPTY FILE",
              )}
            {state === "disabled" &&
              t("TRẠNG THÁI: VÔ HIỆU HÓA", "STATUS: DISABLED")}
          </span>
        </div>

        <span className="flex items-center gap-1.5 font-mono-label text-[11px] text-[#E6E2DA]">
          <kbd className="neo-keycap-on-red">Ctrl</kbd>
          <kbd className="neo-keycap-on-red">O</kbd>
        </span>
      </div>
    </section>
  );
}
