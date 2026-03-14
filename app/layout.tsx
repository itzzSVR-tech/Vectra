import type { Metadata } from "next";
import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import { Quantico } from "next/font/google";
import "./globals.css";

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
            <html lang="en">
                <body
                    className={`${quantico.className} antialiased bg-background text-foreground`}
                >
                    <Show when={"signed-in"}>
                        <header className="border-b border-border bg-card/60 backdrop-blur-sm">
                            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-end gap-2 px-6 py-3 sm:px-10 lg:px-16">
                                <UserButton
                                    appearance={{
                                        elements: {
                                            avatarBox: "w-8 h-8",
                                        },
                                    }}
                                />
                            </div>
                        </header>
                    </Show>
                    {children}
                </body>
            </html>
        </ClerkProvider>
    );
}
