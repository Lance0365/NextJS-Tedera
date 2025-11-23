import Link from "next/link";
import Image from 'next/image';
import bgImage from '../../images/bg.jpg';
import logo1 from '../../images/logo1.jpg';
import logoMain from '../../images/logo.png';
import logo2 from '../../images/logo2.jpg';

export default function Education() {
    return (
        <main className="page">
            <div className="container-max relative">
                <section className="card">
                    <div className="edu-header-row">
                      <h1 className="text-4xl font-bold mb-4">Education</h1>

                      <div className="edu-hover-group" aria-hidden>
                        <div className="edu-hover-item">
                            <Image src={logo1} alt="logo 1" width={88} height={88} className="object-cover rounded-full" />
                        </div>
                        <div className="edu-hover-item">
                            <Image src={logoMain} alt="logo main" width={88} height={88} className="object-cover rounded-full" />
                        </div>
                        <div className="edu-hover-item">
                            <Image src={logo2} alt="logo 2" width={88} height={88} className="object-cover rounded-full" />
                        </div>
                      </div>
                    </div>

                    <p className="text-lg text-white-700 mb-4">
                        I&apos;m currently studying IT at Naga College Foundation. Below are highlights of my academic path and relevant courses.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-1 gap-6 items-start">
                        <div>
                            <h2 className="text-2xl font-semibold mt-2 mb-2">Formal Education</h2>
                            <ul className="list-disc pl-6 text-white-700">
                                <li><strong>Naga College Foundation</strong><br></br>
                                — BS in Information Technology 
                                <li><strong>Leon Q. Mercado High School</strong><br></br>
                                — General Academic Strand</li>
                                </li>   
                            </ul>

                            <h2 className="text-2xl font-semibold mt-4 mb-2">Selected Coursework & Projects</h2>
                            <ul className="list-disc pl-6 text-white-700">
                                <li>Web Development</li>
                                <li>Database Systems</li>
                                <li>Programming</li>
                            </ul>
                        </div>

                        
                    </div>
                </section>

                <nav className="page-nav fixed top-20 md:top-4 md:right-20 right-4 z-40 flex flex-col md:flex-row gap-3 pointer-events-auto">
                    <Link href="/" className="btn">Home</Link>
                    <Link href="/about" className="btn">About</Link>
                    <Link href="/hobbies" className="btn">Hobbies</Link>
                    <Link href="/contact" className="btn">Contact</Link>
                </nav>
            </div>
        </main>
    );
}
