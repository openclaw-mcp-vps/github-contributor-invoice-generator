import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitInvoice – Generate Invoices from GitHub Commits",
  description: "Automatically create professional invoices based on GitHub commits, pull requests, and time tracking for client projects. Perfect for freelance developers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d5f367a6-2096-4c1c-b1d0-0d3555ff5f50"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
