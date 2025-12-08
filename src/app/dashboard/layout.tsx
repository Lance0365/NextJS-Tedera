"use client";
import { useRouter } from "next/navigation";
import { getToken, logoutUser, getUser } from "@/lib/auth";
import { useEffect, useState } from "react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [token, setToken] = useState<string | null>(null);
    const [fullname, setFullname] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const t = getToken();
        const user = getUser();

        setToken(t);
        setFullname(user?.fullname || null);
        setIsLoading(false);

        if (!t) router.push("/login");
    }, [router]);

    if (isLoading) return <div className="p-6 text-white">Loading...</div>;
    if (!token) return null;

    function handleLogout() {
        logoutUser();
        router.push("/login");
    }

    return (
        <div className="relative w-full min-h-screen bg-cover bg-center">

            {/* Full-width container to hold the Page Content (children) */}
            <div className="w-full h-full p-4 md:p-10"> 
                
                {/* Dashboard content wrapper, now full-width */}
                <div className="w-full backdrop-blur-md bg-black/40 p-6 sm:p-8 md:p-10 rounded-2xl shadow-2xl border border-white/10 min-h-[calc(100vh-80px)]"> 
                    
                    {/* Title */}
                    <h1 className="text-3xl font-bold text-white text-center mb-2">
                        Dashboard
                    </h1>

                    {/* Welcome Name */}
                    {fullname && (
                        <p className="text-white text-center text-lg mb-6">
                            Welcome, <span className="font-semibold">{fullname}</span> 👋
                        </p>
                    )}

                    {/* Page Content */}
                    <div className="text-white mb-6">
                        {children}
                    </div>

                    {/* Buttons: Changed spacing, removed w-full, adjusted padding */}
                    <div className="flex justify-end gap-3 pt-6 border-t border-white/10">
                        <button
                            onClick={() => router.push("/")}
                            // Changed py-3 to py-2 and added px-4 for smaller size
                            className="py-2 px-4 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition-colors shadow-md"
                        >
                            Go to Home
                        </button>

                        <button
                            onClick={handleLogout}
                            // Changed py-3 to py-2 and added px-4 for smaller size
                            className="py-2 px-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors shadow-md"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}