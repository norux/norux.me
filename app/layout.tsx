import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable.css";

import "./norux.css";
import "./globals.css";
import { ThemePreference } from "./theme-preference";

const themeScript =
  "document.documentElement.dataset.theme=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없어요 | norux",
  description: "요청한 페이지가 존재하지 않습니다.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemePreference />
        {children}
      </body>
    </html>
  );
}
