import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
    title:
        "Wayne Enterprises Asset Tracker",
    description:
        "A secure Batman-themed wealth and asset tracker"
};

type RootLayoutProps = Readonly<{
    children: React.ReactNode;
}>;

export default function RootLayout({
    children
}: RootLayoutProps) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}