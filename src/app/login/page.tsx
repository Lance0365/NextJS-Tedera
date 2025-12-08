'use client';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { saveToken } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { API_BASE } from '@/lib/config';

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin(e: FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // FIX: Added '/auth' prefix to the login endpoint
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.message || 'Login failed');
                return;
            }

            saveToken(data.accessToken || data.token || data.access_token);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err?.message || 'Network error');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="page page--center">
            <div className="container-max max-w-lg">
                <Card className="bg-black/40 border border-white/5 backdrop-blur-lg p-8">
                    <CardContent className="flex flex-col items-center text-center">
                        <h1 className="text-3xl text-white font-extrabold mb-2">Login</h1>
                        <p className="text-sm text-white/80 mb-6">Sign in to access your dashboard</p>

                        <form onSubmit={handleLogin} className="w-full space-y-4">
                            <Input
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="bg-black/30"
                            />

                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-black/30"
                            />

                            {error && <p className="text-red-400 text-sm">{error}</p>}

                            <Button className="w-full" type="submit" disabled={loading}>
                                {loading ? 'Signing in…' : 'Sign in'}
                            </Button>
                        </form>

                        <div className="mt-4 text-sm text-white/70">
                            Don't have an account?{' '}
                            <button className="underline text-indigo-300" onClick={() => router.push('/register')}>
                                Register
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}