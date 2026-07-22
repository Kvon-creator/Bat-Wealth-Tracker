import "./globals.css";

export const metadata = {
    title: "Wayne Enterprises Asset Tracker",
    description: "Batman-themed wealth and asset tracker"
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}