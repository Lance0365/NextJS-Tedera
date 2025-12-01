import Link from "next/link";

export default function About() {
    return (
        <main className="page">
            <div className="container-max relative">
                <section className="card">
                    <h1 className="text-4xl font-bold mb-4">About Me</h1>

                    <p className="text-lg text-white-700 mb-4">
                    Hi, I&apos;m Lance Lorenze Tedera, currently studying Second-Year College IT student at
                        <a
                            className="ml-1 text-emerald-600 hover:underline"
                            href="https://ncf.edu.ph"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Naga College Foundation.<br></br>
                        </a>
                         I build small web projects, explore UI/UX patterns, and enjoy learning new tools in the JavaScript and React ecosystems.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h2 className="text-2xl font-semibold mt-2 mb-2">Skills & Interests</h2>
                            <ul className="list-disc pl-6 text-white-700">
                                <li>Frontend: React, Next.js, Tailwind CSS</li>
                                <li>Tools: Git, VS Code, Chrome DevTools</li>
                                <li>Interests: accessibility, responsive design, performance</li>
                                
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold mt-2 mb-2">Quick Links</h2>
                            <div className="flex gap-4 items-center mt-2">
                                <a href="https://github.com/Lance0365" target="_blank" rel="noreferrer" className="btn">GitHub</a>
                                <a href="https://web.facebook.com/lancelorenze.tedera" target="_blank" rel="noreferrer" className="btn">Facebook</a>
                                <Link href="/contact" className="btn">Contact</Link>
                            </div>
                        </div>
                    </div>
                </section>

                <nav className="page-nav fixed top-20 md:top-4 md:right-20 right-4 z-40 flex flex-col md:flex-row gap-3 pointer-events-auto">
                    {/* Links to other pages (exclude About) */}
                    <Link href="/" className="btn">Home</Link>
                    <Link href="/dashboard" className="btn">Dashboard</Link>
                    <Link href="/education" className="btn">Education</Link>
                    <Link href="/hobbies" className="btn">Hobbies</Link>
                    <Link href="/contact" className="btn">Contact</Link>
                </nav>
            </div>
        </main>
    );
}