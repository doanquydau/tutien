import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "vn.tutien.dothuyet",
  appName: "Tu Tiên Đồ Thuyết",
  webDir: "out",
  backgroundColor: "#1b1c1b",
  plugins: {
    // DARK là chữ sáng trên nền tối, vì thanh trạng thái luôn nằm trên mặt bia.
    SystemBars: { style: "DARK", initialViewportFitValueHint: "cover" },
  },
};

export default config;
