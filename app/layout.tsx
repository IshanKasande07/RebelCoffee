import type { Metadata } from "next";
import { Archivo_Black, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import clsx from "clsx";

const archivo = Archivo_Black({
    weight: '400',
    subsets: ["latin"],
    variable: "--font-archivo",
    display: 'swap',
});

const space = Space_Mono({
    weight: ['400', '700'],
    subsets: ["latin"],
    variable: "--font-space",
    display: 'swap',
});

export const metadata: Metadata = {
    title: "Adrenaline Rebel | Fuel for the Chaos",
    description: "Legally we can't call it jet fuel. The anti-snooze coffee for the glitch generation.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={clsx(archivo.variable, space.variable, "bg-void-black text-white antialiased")}>
                <SmoothScroll>{children}</SmoothScroll>
            </body>
        </html>
    );
}
