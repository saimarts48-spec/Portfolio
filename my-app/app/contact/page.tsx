"use client"
export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-100 py-20 px-6">
            <div className="max-w-6xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Contact Us
                    </h1>
                    <p className="text-gray-600 mt-4">
                        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </div>

                {/* Contact Section */}
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold">Address</h3>
                            <p className="text-gray-600">
                                Rawalpindi, Pakistan
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold">Email</h3>
                            <p className="text-gray-600">
                                contact@example.com
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold">Phone</h3>
                            <p className="text-gray-600">
                                +92 300 1234567
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="bg-white p-8 rounded-xl shadow-md space-y-6">

                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <textarea
                            rows={5}
                            placeholder="Your Message"
                            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                        >
                            Send Message
                        </button>

                    </form>

                </div>

            </div>
        </div>
    );
}