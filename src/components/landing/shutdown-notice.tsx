"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

/** 배너 높이(h-10)와 Navigation 오프셋(top-10 / top-14)이 함께 움직여야 한다. */
export function ShutdownNotice() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed top-0 left-0 right-0 z-[60] h-10 px-4 flex items-center justify-center gap-2 bg-foreground text-background text-xs sm:text-sm cursor-pointer hover:opacity-90 transition-opacity"
      >
        <span className="truncate">
          TubeWatch 서비스가 2026년 12월 30일부로 종료됩니다.
        </span>
        <span className="shrink-0 underline underline-offset-2 font-medium">
          자세히 보기
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="shutdown-notice-title"
            className="relative w-full max-w-[560px] max-h-[80vh] bg-background border border-foreground/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-background border-b border-foreground/10 px-6 py-4 flex items-center justify-between">
              <h2
                id="shutdown-notice-title"
                className="text-xl font-heading font-medium tracking-[-0.02em]"
              >
                서비스 종료 안내
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)] text-sm text-muted-foreground leading-relaxed space-y-4">
              <p>안녕하세요. TubeWatch입니다.</p>
              <p>그동안 TubeWatch를 이용해 주신 모든 분께 진심으로 감사드립니다.</p>
              <p>
                운영상의 사정으로 인해 2026년 12월 30일부로 TubeWatch 서비스를
                종료합니다.
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>
                  <strong className="text-foreground font-medium">서비스 종료일:</strong>{" "}
                  2026년 12월 30일
                </li>
                <li>
                  <strong className="text-foreground font-medium">
                    기존 구독 및 잔여 유료 크레딧 처리:
                  </strong>{" "}
                  별도 안내
                </li>
                <li>
                  <strong className="text-foreground font-medium">개인정보 처리:</strong>{" "}
                  관련 법령 및 개인정보처리방침에 따라 처리
                </li>
              </ul>
              <p>그동안 TubeWatch에 보내주신 관심과 성원에 깊이 감사드립니다.</p>
              <p className="text-foreground/80">TubeWatch 운영팀 드림</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
