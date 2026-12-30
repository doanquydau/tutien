import type { NextConfig } from "next";

// Bản cho app điện thoại (npm run app) là tệp tĩnh nằm trong máy, không có server phía sau.
const dongGoiApp = process.env.DONG_GOI_APP === "1";

// Mọi trang đều dựng sẵn lúc build từ thư mục data, nên không cần cacheComponents.
const nextConfig: NextConfig = dongGoiApp ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {};

export default nextConfig;
