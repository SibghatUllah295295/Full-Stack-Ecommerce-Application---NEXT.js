import AdminNavbar from "@/components/adminComponents/AdminNavbar";
import { verifyAdmin } from "@/server/actions/verifyAdmin";
import { redirect } from 'next/navigation';
export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) {
        redirect('/');
    }
    return (
        <div className="flex flex-row gap-2">
            <AdminNavbar />
            {children}
        </div>
    );
}
