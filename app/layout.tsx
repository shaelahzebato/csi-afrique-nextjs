import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "CSI Afrique | Compagnie des Services Immobiliers d'Afrique",
        template: "%s | CSI Afrique",
    },
    description: "BTP, gestion immobilière, morcellement de terrains, énergie et architecture à Abidjan. Demandez votre devis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="fr"
            className={`${manrope.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <Header/>

                <main>{children}</main>

                <footer className="p-4 bg-gray-100">
                    <p>&copy; 2023 My App. All rights reserved.</p>
                </footer>
            </body>
        </html>
    );
}
