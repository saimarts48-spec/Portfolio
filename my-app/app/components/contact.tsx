export default function Contact() {
    return (
        <section className="py-20 bg-gray-100">
            <div className="max-w-3xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center mb-10">
                    Contact Us
                </h2>

                <form className="space-y-6">

                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full p-3 border rounded-lg"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full p-3 border rounded-lg"
                    />

                    <textarea
                        placeholder="Your Message"
                        rows={5}
                        className="w-full p-3 border rounded-lg"
                    ></textarea>

                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                        Send Message
                    </button>

                </form>

            </div>
        </section>
    );
}