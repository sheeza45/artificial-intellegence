"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900 text-white font-sans">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-700 to-purple-800 shadow-lg">
        <h1 className="text-6xl font-extrabold">AI Future Hub 🤖</h1>
        <p className="mt-4 text-xl text-gray-200">
          Exploring the power of Artificial Intelligence and its impact on our world
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition">
          Learn More
        </button>
      </section>

      {/* About AI Section */}
      <section className="max-w-5xl mx-auto py-16 px-6 text-center">
        <h2 className="text-4xl font-bold text-yellow-400">What is AI?</h2>
        <p className="mt-4 text-lg text-gray-300 leading-relaxed">
          Artificial Intelligence (AI) is the simulation of human intelligence
          in machines programmed to think, reason, and learn. It is shaping
          industries, improving lives, and creating opportunities that once
          seemed impossible.
        </p>
      </section>

      {/* Applications Section */}
      <section className="bg-gray-900 py-16">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-10">
          Applications of AI
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6">
          <div className="bg-white/10 p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold text-blue-400">Healthcare</h3>
            <p className="mt-3 text-gray-300">
              AI helps in early disease detection, drug discovery, and robotic
              surgeries.
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold text-green-400">Education</h3>
            <p className="mt-3 text-gray-300">
              Smart tutors, personalized learning, and AI-powered tools for
              students.
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold text-pink-400">Business</h3>
            <p className="mt-3 text-gray-300">
              AI automates processes, analyzes big data, and improves decision
              making.
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold text-purple-400">Robotics</h3>
            <p className="mt-3 text-gray-300">
              From self-driving cars to smart robots, AI is redefining the
              future of automation.
            </p>
          </div>
        </div>
      </section>

      {/* Future of AI Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-yellow-400 text-center">
          The Future of AI
        </h2>
        <p className="mt-6 text-lg text-gray-300 leading-relaxed text-center">
          The future of AI holds unlimited possibilities. It will enhance human
          creativity, solve global challenges like climate change, optimize
          healthcare, and revolutionize industries. However, it also comes with
          responsibilities — ensuring AI remains ethical, fair, and safe for
          humanity. With continuous innovation, AI is not just a technology,
          it’s the key to a smarter, connected, and more advanced world.
        </p>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-r from-purple-800 to-blue-700 py-16 text-center">
        <h2 className="text-3xl font-bold">Want to Explore More?</h2>
        <p className="mt-4 text-lg text-gray-200">
          Join the AI revolution today and be part of the future.
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition">
          Contact Us
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-800">
        <p className="text-gray-400">
          © 2025 AI Future Hub | Created by{" "}
          <span className="text-yellow-400 font-semibold">Sheeza Fatima</span>
        </p>
      </footer>
    </div>
  );
}