"use client";

import React, { useEffect, useState } from "react";
import { getToken, logoutUser } from "@/lib/auth"; 
import { jwtDecode } from "jwt-decode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { API_BASE } from "@/lib/config";

interface Position {
    position_id?: number;
    position_code: string;
    position_name: string;
}

interface JwtPayload {
    sub: number;
    username: string;
    fullname: string;
    role: string;
    exp: number;
    iat: number;
}

// 💡 New helper function to check if the response body is likely empty
async function hasJsonBody(response: Response) {
    const contentType = response.headers.get("content-type");
    const contentLength = response.headers.get("content-length");
    
    // Check if content-type is json AND content-length is greater than 0
    if (contentType && contentType.includes("application/json") && contentLength !== "0") {
        return true;
    }
    // For safety, assume non-empty if content-length is missing but status is OK
    return response.ok && !contentLength;
}


export default function DashboardPage() {
    const router = useRouter();

    const [positions, setPositions] = useState<Position[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fullname, setFullname] = useState<string | null>(null);

    const [positionCode, setPositionCode] = useState("");
    const [positionName, setPositionName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        const token = getToken();

        if (token) {
            try {
                const user = jwtDecode<JwtPayload>(token);
                setFullname(user.fullname || null);
            } catch (err) {
                console.error("Failed to decode token:", err);
                setFullname(null);
            }
        }

        if (!token) {
            router.push("/login");
            return;
        }
        fetchPositions();
    }, []);

    function authHeaders() {
        const token = getToken();
        return {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        };
    }

    async function fetchPositions() {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}/positions`, {
                headers: authHeaders(),
            });

            if (response.status === 401) {
                logoutUser();
                router.push("/login");
                return;
            }

            if (!response.ok) throw new Error(`Fetch failed: ${response.status}`);

            // 💡 FIX: Only attempt to parse JSON if we detect a body
            let data: Position[] = [];
            if (await hasJsonBody(response)) {
                data = await response.json();
            }
            setPositions(data);

        } catch (err: any) {
            setError(err.message || "Failed to fetch positions");
        } finally {
            setLoading(false);
        }
    }

    async function handleCreateOrUpdate(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        const payload: Position = {
            position_code: positionCode,
            position_name: positionName,
        };

        try {
            let res: Response;

            if (editingId) {
                res = await fetch(`${API_BASE}/positions/${editingId}`, {
                    method: "PUT",
                    headers: authHeaders(),
                    body: JSON.stringify(payload),
                });
            } else {
                res = await fetch(`${API_BASE}/positions`, {
                    method: "POST",
                    headers: authHeaders(),
                    body: JSON.stringify(payload),
                });
            }

            if (res.status === 401) {
                logoutUser();
                router.push("/login");
                return;
            }

            if (!res.ok) {
                let errorMessage = `Request failed: ${res.status}`;
                // 💡 FIX: Safely attempt to parse JSON response for error messages
                if (await hasJsonBody(res)) {
                    try {
                        const errJson = await res.json();
                        if (errJson.message) {
                            errorMessage = errJson.message;
                        }
                    } catch {
                        // Ignore JSON parsing failure, use default status message
                    }
                }
                throw new Error(errorMessage);
            }

            setPositionCode("");
            setPositionName("");
            setEditingId(null);

            fetchPositions();
        } catch (err: any) {
            setError(err.message || "Save failed");
        }
    }

    function startEdit(pos: Position) {
        setEditingId(pos.position_id ?? null);
        setPositionCode(pos.position_code);
        setPositionName(pos.position_name);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function handleDelete(id?: number) {
        if (!id) return;
        if (!confirm("Delete this position?")) return;

        try {
            const res = await fetch(`${API_BASE}/positions/${id}`, {
                method: "DELETE",
                headers: authHeaders(),
            });

            if (res.status === 401) {
                logoutUser();
                router.push("/login");
                return;
            }
            
            // NOTE: Since delete usually returns 204 (No Content), we don't call res.json() here.
            if (!res.ok) throw new Error(`Delete failed: ${res.status}`);

            fetchPositions();
        } catch (err: any) {
            setError(err.message || "Delete failed");
        }
    }

    function handleCancelEdit() {
        setEditingId(null);
        setPositionCode("");
        setPositionName("");
    }

    return (
        <div className="text-white">
            <div className="max-w-4xl mx-auto">
                <Card className="mb-6">
                    <CardContent>
                        <h2 className="text-lg font-semibold mb-2 text-white">
                            {editingId ? "Edit Position" : "Create Position"}
                        </h2>

                        <form
                            onSubmit={handleCreateOrUpdate}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4"
                        >
                            <Input
                                placeholder="Position Code"
                                value={positionCode}
                                onChange={(e) => setPositionCode(e.target.value)}
                                required
                            />

                            <Input
                                placeholder="Position Name"
                                value={positionName}
                                onChange={(e) => setPositionName(e.target.value)}
                                required
                            />

                            <div className="flex items-center gap-2 flex-wrap">
                                <Button type="submit">
                                    {editingId ? "Update" : "Create"}
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={fetchPositions}
                                >
                                    Refresh
                                </Button>

                                {editingId && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancelEdit}
                                    >
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </form>

                        {error && <p className="text-red-400 mt-2">{error}</p>}
                    </CardContent>
                </Card>

                <section>
                    <h2 className="text-lg font-semibold mb-4">
                        Positions List {loading && "(loading...)"}
                    </h2>

                    <div className="overflow-x-auto bg-white/10 rounded shadow">
                        <table className="w-full text-left">
                            <thead className="bg-white/20">
                                <tr>
                                    <th className="px-4 py-2">ID</th>
                                    <th className="px-4 py-2">Code</th>
                                    <th className="px-4 py-2">Name</th>
                                    <th className="px-4 py-2">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {positions.length === 0 && !loading && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-4 py-6 text-center text-sm text-white/50"
                                        >
                                            No Positions Found
                                        </td>
                                    </tr>
                                )}

                                {positions.map((p) => (
                                    <tr key={p.position_id} className="border-t border-white/10">
                                        <td className="px-4 py-2">{p.position_id}</td>
                                        <td className="px-4 py-2">{p.position_code}</td>
                                        <td className="px-4 py-2">{p.position_name}</td>
                                        <td className="px-4 py-2">
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => startEdit(p)}
                                                >
                                                    Edit
                                                </Button>

                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() =>
                                                        handleDelete(p.position_id)
                                                    }
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

            </div>
        </div>
    );
}