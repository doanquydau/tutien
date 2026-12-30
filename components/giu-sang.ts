/** Giữ màn hình sáng tới khi gọi hàm trả về. Máy nào không hỗ trợ thì thôi. */
export function giuSang(): () => void {
  let huy = false;

  // Trong app thì dùng cờ của hệ điều hành: wakeLock của WebView hay kẹt sau khi ra màn hình chính rồi quay lại.
  if ("Capacitor" in window) {
    // Đừng trả KeepAwake ra khỏi hàm async: plugin là Proxy nên bị nhầm là promise và treo luôn.
    const goi = import("@capacitor-community/keep-awake");
    goi.then(({ KeepAwake }) => (huy ? undefined : KeepAwake.keepAwake())).catch(() => {});
    return () => {
      huy = true;
      goi.then(({ KeepAwake }) => KeepAwake.allowSleep()).catch(() => {});
    };
  }

  let khoa: WakeLockSentinel | undefined;
  const xin = () => {
    if (document.visibilityState !== "visible") return;
    navigator.wakeLock?.request("screen").then(
      (k) => {
        if (huy) void k.release();
        else khoa = k;
      },
      () => {},
    );
  };
  xin();
  // Trình duyệt tự nhả khoá khi trang bị ẩn, nên quay lại thì phải xin lần nữa.
  document.addEventListener("visibilitychange", xin);
  return () => {
    huy = true;
    document.removeEventListener("visibilitychange", xin);
    void khoa?.release();
  };
}
