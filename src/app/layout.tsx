import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteNav } from "../components/site/SiteNav";
import { SiteFooter } from "../components/site/SiteFooter";

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist",
});

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
});

const instrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: ["normal", "italic"],
    variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://hypersave.io"),
    title: {
        default: "Hypersave — Governed memory for AI at work",
        template: "%s — Hypersave",
    },
    description:
        "One memory layer for the AI tools and agents your company uses. Each person's AI recalls only what they're allowed to see, cites its sources, and forgets on command. Stored in the EU.",
    keywords: [
        "governed memory",
        "AI memory",
        "company memory",
        "permission-aware AI",
        "AI governance",
        "memory API",
        "MCP memory",
        "GDPR AI memory",
        "Hypersave",
    ],
    authors: [{ name: "Unite Group Inc." }],
    openGraph: {
        type: "website",
        url: "https://hypersave.io",
        siteName: "Hypersave",
        title: "Hypersave — Governed memory for AI at work",
        description:
            "One memory for every AI at work. Permission-aware, cited, forgettable, stored in the EU.",
    },
    twitter: {
        card: "summary_large_image",
        title: "Hypersave — Governed memory for AI at work",
        description:
            "One memory for every AI at work. Permission-aware, cited, forgettable, stored in the EU.",
        creator: "@HypersaveAI",
    },
    icons: {
        icon: "/favicon.svg",
        apple: "/favicon.svg",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased bg-white text-zinc-950`}
            >
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
                >
                    Skip to content
                </a>
                <SiteNav />
                <div id="main" tabIndex={-1} className="outline-none">
                    {children}
                </div>
                <SiteFooter />
            </body>
        </html>
    );
}
