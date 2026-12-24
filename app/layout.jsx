import "./globals.css";
import { Outfit } from "next/font/google";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit"
});

export default function RootLayout({ children }) {
    return (
        <html lang="id" className={`${outfit.variable}`}>
            <body className="bg-neutral-950 text-neutral-50">
                {children}
            </body>
        </html>
    );
}
