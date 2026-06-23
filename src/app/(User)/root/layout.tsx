import Navbar from "@/components/Navbar";
import { Suspense } from "react";
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Navbar />
            <Suspense fallback={<div></div>}>
                {children}
            </Suspense>
        </div>
    );
}
