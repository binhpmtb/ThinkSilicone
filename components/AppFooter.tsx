"use client";
import type { Lang } from "@/lib/navigation";

export default function AppFooter({ lang }: { lang: Lang }) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);

  return (
    <footer>
      <div className="footer-institution">ThinkSilicone</div>
      <a className="text-button" href="#/credits">
        {t("Nguồn & giấy phép", "Credits & licenses")}
      </a>
      <span>
        {t("Code chạy trên thiết bị của bạn", "Your code runs on your device")}
      </span>
    </footer>
  );
}
