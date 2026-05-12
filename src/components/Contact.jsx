import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden"
    >

      <div className="container-main">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-300 uppercase tracking-[8px] font-semibold mb-5">
            Get In Touch
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
            Contact{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="w-32 h-[5px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 mb-10"></div>

          <p className="text-gray-300 text-lg leading-[2rem] max-w-4xl">
            I am open to internships, full-time opportunities,
            collaborations, and software engineering roles.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10 mt-24">

          <motion.a
            href="mailto:priyanshujena131@gmail.com"
            whileHover={{
              y: -10,
            }}
            className="relative group"
          >

            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-cyan-400/30 to-purple-500/30 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 flex flex-col items-center">

              <div className="w-20 h-20 rounded-3xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-8">
                <FaEnvelope className="text-4xl text-cyan-300" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Email
              </h3>

              <p className="text-gray-300 text-center break-all">
                priyanshujena131@gmail.com
              </p>

            </div>

          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/priyanshu-jena-916939249/"
            target="_blank"
            whileHover={{
              y: -10,
            }}
            className="relative group"
          >

            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-cyan-400/30 to-purple-500/30 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 flex flex-col items-center">

              <div className="w-20 h-20 rounded-3xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-8">
                <FaLinkedin className="text-4xl text-cyan-300" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                LinkedIn
              </h3>

              <p className="text-gray-300 text-center">
                Connect professionally
              </p>

            </div>

          </motion.a>

          <motion.a
            href="https://github.com/Priyanshu22103"
            target="_blank"
            whileHover={{
              y: -10,
            }}
            className="relative group"
          >

            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-cyan-400/30 to-purple-500/30 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 flex flex-col items-center">

              <div className="w-20 h-20 rounded-3xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-8">
                <FaGithub className="text-4xl text-cyan-300" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                GitHub
              </h3>

              <p className="text-gray-300 text-center">
                Explore my repositories
              </p>

            </div>

          </motion.a>

        </div>

        <div className="border-t border-white/10 mt-24 pt-8 text-center text-gray-500 text-sm">
          © 2026 Priyanshu Jena • Crafted with React
        </div>

      </div>

    </section>
  );
}

export default Contact;