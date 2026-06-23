'use client';
import React from "react";
import { useRouter } from "next/navigation";
const AdminChecker = ({ isAdmin, children }: { isAdmin: boolean, children: React.ReactNode }) => {
    const router = useRouter();
    if (!isAdmin) {
        router.push('/');
    }
    return (
        <div>
            {children}
        </div>
    )
}

export default AdminChecker;