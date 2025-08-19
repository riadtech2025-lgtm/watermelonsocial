import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Watermelon Social",
  description: "A fresh social app with watermelon vibes 🍉",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
          <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-50">
            <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-watermelon-red" />
                <span className="font-bold text-xl">Watermelon Social</span>
              </div>
              <a href="/auth" className="px-3 py-1.5 rounded-2xl bg-watermelon-green text-white shadow-soft">Sign in</a>
            </div>
          </header>
          <main className="mx-auto max-w-4xl px-4 py-6">{children}</main>
          <footer className="border-t bg-white/70 backdrop-blur">
            <div className="mx-auto max-w-4xl px-4 py-6 text-sm text-gray-600">
              © {new Date().getFullYear()} Watermelon Social
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
