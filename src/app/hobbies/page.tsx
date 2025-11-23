import Link from "next/link";

export default function Hobbies() {
    return (
        <main className="page">
            <div className="container-max relative">
                <section className="card">
                    <h1 className="text-4xl font-bold mb-4">Hobbies & Interests</h1>

                    <p className="text-lg text-white-700 mb-6">When I&apos;m not studying, I enjoy a few hobbies that keep me curious and creative.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-md border border-border bg-card-foreground/5">
                            <h3 className="font-semibold">Nature & Road Tripping</h3>
                            <p className="text-sm text-white-700">Building small apps, experimenting with UI patterns, and learning new libraries.</p>
                        </div>
                        <div className="p-4 rounded-md border border-border bg-card-foreground/5">
                            <h3 className="font-semibold">Watch Movies</h3>
                            <p className="text-sm text-white-700">Playing pickup games with friends — great for teamwork and fitness.</p>
                        </div>
                        <div className="p-4 rounded-md border border-border bg-card-foreground/5">
                            <h3 className="font-semibold">Gaming</h3>
                            <p className="text-sm text-white-700">Books on tech, productivity, and personal growth.</p>
                        </div>
                        <div className="p-4 rounded-md border border-border bg-card-foreground/5">
                            <h3 className="font-semibold">Photography (casual)</h3>
                            <p className="text-sm text-white-700">Capturing landscapes and everyday moments while exploring composition.</p>
                        </div>
                    </div>
                </section>

                <nav className="page-nav fixed top-20 md:top-4 md:right-20 right-4 z-40 flex flex-col md:flex-row gap-3 pointer-events-auto">
                    <Link href="/" className="btn">Home</Link>
                    <Link href="/about" className="btn">About</Link>
                    <Link href="/education" className="btn">Education</Link>
                    <Link href="/contact" className="btn">Contact</Link>
                </nav>
            </div>
        </main>
    );
}
