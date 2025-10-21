import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 flex flex-col items-center justify-center text-center p-6 overflow-hidden">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-10"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">
          Build Your <span className="text-blue-600">Dream Resume</span>{" "}
          Effortlessly
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Create, customize, and download a professional resume in minutes — no
          design skills required.
        </p>
        <Link
          to="/editor"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg transform transition hover:scale-105"
        >
          Start Building →
        </Link>
      </motion.div>

      {/* Floating Shapes Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <motion.div
          className="absolute bg-blue-200 rounded-full w-32 h-32 top-10 left-10 opacity-50"
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bg-purple-200 rounded-full w-40 h-40 bottom-20 right-20 opacity-40"
          animate={{ y: [0, -25, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Feature Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl z-10"
        id="features"
      >
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
          <h3 className="font-semibold text-xl mb-2 text-blue-600">
            🎨 Live Preview
          </h3>
          <p className="text-gray-600">
            Edit your resume and see changes instantly with our side-by-side
            live preview editor.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
          <h3 className="font-semibold text-xl mb-2 text-blue-600">
            🧩 Multiple Templates
          </h3>
          <p className="text-gray-600">
            Choose from modern, creative, or minimal templates that best suit
            your style.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
          <h3 className="font-semibold text-xl mb-2 text-blue-600">
            📄 One-Click Export
          </h3>
          <p className="text-gray-600">
            Download your resume instantly as a high-quality PDF — print-ready
            and professional.
          </p>
        </div>
      </motion.div>

      {/* Testimonials Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-24 max-w-5xl text-center z-10"
        id="testimonials"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          What Our Users Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Aarav Patel",
              text: "This resume builder is amazing! I landed my first job using a resume I created here.",
            },
            {
              name: "Priya Sharma",
              text: "Loved how simple and fast it was. The live preview feature is a game-changer!",
            },
            {
              name: "Rahul Mehta",
              text: "Beautiful templates and one-click export make it so easy to share my resume with recruiters.",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <p className="text-gray-700 italic mb-4">“{t.text}”</p>
              <h4 className="font-semibold text-blue-600">— {t.name}</h4>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Call to Action Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-24 mb-16 text-center max-w-3xl z-10"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Ready to Create Your Resume?
        </h2>
        <p className="text-gray-600 mb-6">
          Get started today and stand out from the crowd with a stunning,
          professional resume.
        </p>
        <Link
          to="/editor"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg transform transition hover:scale-105"
        >
          Build Now →
        </Link>
      </motion.section>
    </div>
  );
}

//Features Added:
// - Testimonials section with 3 user cards
// - Animated Call-to-Action (CTA) encouraging users to start
// - Fully responsive with Framer Motion scroll animations
