import Link from "next/link";

export default function Home() {
  return (
    <div className="page page--center">
      <div className="container-max flex flex-col gap-12">
        <header className="card">
          <h2 className="text-4xl md:text-5xl font-bold text-white-800 mb-2">Hi, Welcome to my Personal Portfolio</h2>
          {/* Removed 'flex justify-center' as the parent 'page--center' makes the container content center-aligned, and 'text-center' is on the container */}
          <p className="text-lg text-white-700">Explore my education, hobbies, and feel free to reach out!</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/about" className="card text-center">
            <div className="mb-4 flex justify-center text-indigo-600">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a4 4 0 100 8 4 4 0 000-8zM2 18a8 8 0 1116 0H2z" clipRule="evenodd" />
                </svg>
            </div>
            <h3 className="text-lg font-semibold">About Me</h3>
          </Link>

          <Link href="/education" className="card text-center">
            <div className="mb-4 flex justify-center text-emerald-600">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Education</h3>
          </Link>

          <Link href="/hobbies" className="card text-center">
            <div className="mb-4 flex justify-center text-red-600">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Hobbies</h3>
          </Link>

          <Link href="/contact" className="card text-center">
            <div className="mb-4 flex justify-center text-indigo-600">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Contact</h3>
          </Link>
        </section>
      </div>
    </div>
  );
}