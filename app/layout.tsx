import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "EspriMatik - Espri Paylaşım Platformu",
    description: "Orijinal esprileri paylaş, oy ver ve en iyi komedyenleri keşfet. Mizahın demokratik platformu.",
    keywords: ["espri", "komedi", "mizah", "joke", "humor", "paylaşım"],
    authors: [{ name: "EspriMatik" }],
    openGraph: {
        title: "EspriMatik - Espri Paylaşım Platformu",
        description: "Orijinal esprileri paylaş, oy ver ve en iyi komedyenleri keşfet.",
        type: "website",
        locale: "tr_TR",
    },
    twitter: {
        card: "summary_large_image",
        title: "EspriMatik",
        description: "Mizahın demokratik platformu",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr">
            <body className="bg-zinc-950 text-white antialiased">
                {children}
            </body>
        </html>
    );
}
