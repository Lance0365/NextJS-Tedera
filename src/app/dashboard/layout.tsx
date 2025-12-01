"use client";
import { useRouter } from "next/navigation";
import { getToken, logoutUser } from "@/lib/auth";
import { useEffect, useState } from "react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const t = getToken();
        setToken(t);
        setIsLoading(false);

        if (!t) router.push("/login");
    }, [router]);

    if (isLoading) return <div className="p-6">Loading...</div>;
    if (!token) return null;

    function handleLogout() {
        logoutUser();
        router.push("/login");
    }

    return (
        <div className="relative w-full h-screen bg-cover bg-center">

            {/* Center Card */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="w-full max-w-xl backdrop-blur-md bg-black/40 p-10 rounded-2xl shadow-2xl border border-white/10">

                    {/* Title */}
                    <h1 className="text-3xl font-bold text-white text-center mb-4">
                        Dashboard
                    </h1>

                    {/* Page Content */}
                    <div className="text-white mb-6">{children}</div>

                    {/* Buttons */}
                    <div className="space-y-3">
                        <button
                            onClick={() => router.push("/")}
                            className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition shadow-md"
                        >
                            Go to Home
                        </button>

                        <button
                            onClick={handleLogout}
                            className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition shadow-md"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
