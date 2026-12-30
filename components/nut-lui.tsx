"use client";

import { useEffect } from "react";

/** Nút Back của Android: đóng phòng tập trước, rồi mới lùi trang, hết trang thì thu app xuống nền. */
export function NutLui() {
  useEffect(() => {
    // Trên web không có cầu nối này nên cũng không tải thêm gì.
    if (!("Capacitor" in window)) return;
    let huy = false;
    let go: (() => void) | undefined;
    void import("@capacitor/app").then(async ({ App }) => {
      const nghe = await App.addListener("backButton", ({ canGoBack }) => {
        const hop = document.querySelector<HTMLDialogElement>("dialog[open]");
        if (hop) hop.close();
        else if (canGoBack) window.history.back();
        else void App.minimizeApp();
      });
      if (huy) void nghe.remove();
      else go = () => void nghe.remove();
    });
    return () => {
      huy = true;
      go?.();
    };
  }, []);
  return null;
}
