'use client';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { API_BASE } from '@/lib/config';

export default function RegisterPage() {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [fullname, setFullname] = useState('');
    const [age, setAge] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleRegister(e: FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, fullname, age, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || 'Registration failed');
                return;
            }

            router.push('/login');
        } catch (err: any) {
            setError(err?.message || 'Network error');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="page page--center">
            <div className="container-max max-w-md">
                <Card className="bg-black/40 border border-white/5 backdrop-blur-lg p-8">
                    <CardContent className="flex flex-col items-center text-center">
                        <h1 className="text-2xl font-extrabold mb-2">Register</h1>
                        <p className="text-sm text-white/80 mb-6">Create a new account</p>

                        <form onSubmit={handleRegister} className="w-full space-y-4">
                            <Input
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="bg-black/30"
                            />

                            <Input
                                placeholder="Fullname"
                                value={fullname}
                                onChange={(e) => setFullname(e.target.value)}
                                className="bg-black/30"
                            />

                            <Input
                                placeholder="Age"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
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
                                {loading ? 'Creating…' : 'Register'}
                            </Button>
                        </form>

                        <div className="mt-4 text-sm text-white/70">
                            Already have an account?{' '}
                            <button className="underline text-indigo-300" onClick={() => router.push('/login')}>
                                Login
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
