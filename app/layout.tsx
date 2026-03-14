import type { Metadata } from "next";
import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import { Quantico, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const quantico = Quantico({
    subsets: ["latin"],
    weight: "400",
});

export const metadata: Metadata = {
    title: "Vectra",
    description:
        "Your AI-powered career guide. Get personalized 12-month plans, track progress, and chat with Jake, your 24/7 career assistant.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en" className={cn("font-sans", geist.variable)}>
                <body
                    className={`${quantico.className} antialiased bg-background text-foreground`}
                >
                    {children}
                </body>
            </html>
        </ClerkProvider>
    );
}
