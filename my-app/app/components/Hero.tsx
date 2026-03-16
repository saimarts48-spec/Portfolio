export default function Hero() {
    return (
        <section className="w-full bg-gray-100 py-24">
            <div className="max-w-7xl mx-auto px-6 text-center">

                <h1 className="text-5xl font-bold text-gray-900 mb-6">
                    Build Your Digital Future- us
                </h1>

                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                    We help businesses grow online with modern design, powerful
                    development, and smart digital solutions and businesses.
                </p>

                <div className="flex justify-center gap-4">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                        Get Started
                    </button>

                    <button className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-200 transition">
                        Learn More
                    </button>
                </div>

            </div>
        </section>
    );
}