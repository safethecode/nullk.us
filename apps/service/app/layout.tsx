import type { Metadata } from "next/types";
import type { ReactNode } from "react";
import { pretendard } from "@/styles/fonts";
import "@heiglabs/design-system/styles";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nullk.us"),
  title: "사이트 이전 안내 | nullk.us",
  description: "이 사이트는 이전되었습니다. This site has moved.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.variable} antialiased`}>{children}</body>
    </html>
  );
}
