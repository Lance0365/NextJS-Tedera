"use client";
import { getToken } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";

interface JwtPayload {
    sub: number;
    username: string;
    fullname: string;
    role: string;
    exp: number;
    iat: number;
}

export default function DashboardHome() {
    const [username, setUsername] = useState("Guest");
    const [fullname, setFullname] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = getToken();

        if (token) {
            try {
                const decoded = jwtDecode<JwtPayload>(token);
                if (decoded.username) {
                    setUsername(decoded.username);
                }
            } catch (e) {
                console.error("Token decoding failed:", e);
                setUsername("User (decode failed)");
            }
        }

        setIsLoading(false);
    }, []);

    if (isLoading) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-xl flex justify-center font-semibold mb-2">Welcome User @{username}!</h1>
        </div>
    );
}
