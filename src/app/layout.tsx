import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meterline Optimizer — LLM Cost Calculator",
  description:
    "Find out how much you can save on OpenAI, Anthropic, Google, Mistral, DeepSeek, and Llama API bills without hurting quality.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
