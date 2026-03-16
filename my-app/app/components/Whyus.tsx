export default function WhyUs() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 text-center">

                <h2 className="text-4xl font-bold mb-12">
                    Why Choose Us
                </h2>

                <div className="grid md:grid-cols-3 gap-8">

                    <div className="p-6 shadow-lg rounded-xl">
                        <h3 className="text-xl font-semibold mb-4">
                            Modern Design
                        </h3>
                        <p className="text-gray-600">
                            We create clean and modern interfaces that make your
                            brand stand out.
                        </p>
                    </div>

                    <div className="p-6 shadow-lg rounded-xl">
                        <h3 className="text-xl font-semibold mb-4">
                            Fast Performance
                        </h3>
                        <p className="text-gray-600">
                            Our websites are optimized for speed and performance.
                        </p>
                    </div>

                    <div className="p-6 shadow-lg rounded-xl">
                        <h3 className="text-xl font-semibold mb-4">
                            Reliable Support
                        </h3>
                        <p className="text-gray-600">
                            We provide continuous support to keep your business running.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}