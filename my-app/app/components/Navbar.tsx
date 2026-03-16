import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <div className="text-2xl font-bold text-blue-600">
                        <Link href="/">MyApp</Link>
                    </div>

                    {/* Menu */}
                    <div className="flex space-x-8 text-gray-700 font-medium">
                        <Link href="/" className="hover:text-blue-600 transition">
                            Home
                        </Link>

                        <Link href="/about" className="hover:text-blue-600 transition">
                            About
                        </Link>

                        <Link href="/services" className="hover:text-blue-600 transition">
                            Services
                        </Link>

                        <Link href="/contact" className="hover:text-blue-600 transition">
                            Contact
                        </Link>
                    </div>

                </div>
            </div>
        </nav>
    );
}