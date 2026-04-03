import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 엄격 모드 활성화 (개발 시 이중 렌더링으로 버그 조기 발견)
  reactStrictMode: true,

  // 이미지 최적화 도메인 설정 (필요 시 추가)
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
