import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Teesha Khandale — Software Engineer", description: "Personal portfolio of Teesha Khandale, featuring software engineering projects, experience, skills, and interests.", openGraph: { title: "Teesha Khandale — Software Engineer", description: "Personal portfolio of Teesha Khandale, featuring software engineering projects, experience, skills, and interests.", type: "website" }, icons: { icon: "/icon.svg" } };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
