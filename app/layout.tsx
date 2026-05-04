import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnLens – Analyze Cancellation Emails to Stop Churn",
  description: "Process customer cancellation emails with AI to categorize churn reasons and get retention strategy recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b6145f8d-e8fe-4be5-b65f-009a7d65bd63"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
