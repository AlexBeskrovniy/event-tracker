import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import IconsSprite from "@/app/components/ui/IconsSprite";

const inter = Inter({
    subsets: ['latin', 'cyrillic'],
    variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "Event Tracker App",
  description: "Interactive calendar to track your events",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
        <body className='min-h-full'>
            <IconsSprite />
            <div className='min-h-screen my-0 mx-auto text-center'>
              {children}
            </div>
        </body>
    </html>
  );
}
