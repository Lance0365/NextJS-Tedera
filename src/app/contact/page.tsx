import Link from "next/link";

export default function Contact() {
    return (
            <main className="page page--top">
                <div className="container-max relative">
                <section className="card">
                    <h1 className="text-4xl font-bold mb-4">Contact</h1>

                    <p className="text-lg text-white-700 mb-4">
                        I&apos;d love to hear from you. Whether it&apos;s a project idea, collaboration, or a quick question<br></br> — drop a message below or reach me via email.
                    </p>

                    <div className="space-y-4 mb-6">
                        <p className="text-sm text-white-600">
                            <strong>Email:</strong>{' '}
                            <a className="text-indigo-600 hover:underline">lltedera@gbox.ncf.edu.ph</a>
                        </p>
                        <p className="text-sm text-white-600"><strong>Phone:</strong> +63 956 308 6096</p>
                    </div>

                    <h2 className="text-2xl font-semibold mt-2 mb-4">Message</h2>
                    <form className="grid grid-cols-1 gap-4 mt-2">
                        <input className="p-3 border rounded focus:outline-none focus:ring focus:ring-ring" placeholder="Your name" name="name" />
                        <input className="p-3 border rounded focus:outline-none focus:ring focus:ring-ring" placeholder="Your email" name="email" />
                        <textarea className="p-3 border rounded focus:outline-none focus:ring focus:ring-ring" placeholder="Your message" name="message" />
                        <div>
                            <button type="button" className="btn">Send Message (demo)</button>
                        </div>
                    </form>
                </section>

                <nav className="page-nav fixed top-20 md:top-4 md:right-20 right-4 z-40 flex flex-col md:flex-row gap-3 pointer-events-auto">
                    <Link href="/" className="btn">Home</Link>
                    <Link href="/dashboard" className="btn">Dashboard</Link>
                    <Link href="/about" className="btn">About</Link>
                    <Link href="/education" className="btn">Education</Link>
                    <Link href="/hobbies" className="btn">Hobbies</Link>
                </nav>
            </div>
        </main>
    );
}
