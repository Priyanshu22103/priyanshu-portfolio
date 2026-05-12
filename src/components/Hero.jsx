// Hero.jsx

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-scroll";
import profileImg from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20"
    >
      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[380px] h-[380px] bg-cyan-500/15 blur-[130px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-100px] w-[350px] h-[350px] bg-purple-500/15 blur-[130px] rounded-full"></div>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 grid md:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >

          {/* SMALL HEADING */}
          <p className="uppercase tracking-[7px] text-cyan-300 text-xs sm:text-sm font-semibold mb-6">
            Welcome To My Portfolio
          </p>

          {/* MAIN TITLE */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] mb-7">
            Hi, I'm <br />

            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Priyanshu Jena
            </span>
          </h1>

          {/* TYPEWRITER */}
          <div className="h-[55px] sm:h-[65px] mb-6">

            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-200">

              <Typewriter
                words={[
                  "Full Stack Developer",
                  "React Developer",
                  "Java Developer",
                  "Software Engineer",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />

            </h2>

          </div>

          {/* DESCRIPTION */}
          <p className="text-slate-400 text-base sm:text-lg leading-8 max-w-2xl mx-auto md:mx-0">
            Full Stack Developer focused on building scalable web
            applications, modern React interfaces, and backend-driven
            systems using Java, JSP/Servlets, and MySQL.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10 justify-center md:justify-start">

            {/* VIEW PROJECTS */}
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="cursor-pointer"
            >
              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold shadow-lg shadow-cyan-500/20 hover:scale-105 hover:shadow-cyan-500/40 transition duration-300">
                View Projects
              </button>
            </Link>

            {/* RESUME */}
            <a
              href="/Priyanshu_Jena_Resume.pdf"
              download
            >
              <button className="px-8 py-4 rounded-2xl border border-cyan-400/30 bg-white/5 backdrop-blur-xl text-white font-semibold hover:bg-cyan-400 hover:text-black hover:scale-105 transition duration-300">
                Download Resume
              </button>
            </a>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center relative"
        >

          {/* OUTER GLOW */}
          <div className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 blur-3xl opacity-20 animate-pulse"></div>

          {/* GLASS CARD */}
          <div className="relative p-3 rounded-[36px] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_rgba(34,211,238,0.15)]">

            {/* IMAGE */}
            <div className="w-[260px] h-[260px] sm:w-[290px] sm:h-[290px] md:w-[320px] md:h-[320px] rounded-[28px] overflow-hidden border border-cyan-400/20">

              <img
                src={profileImg}
                alt="profile"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />

            </div>

          </div>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">

        <div className="w-[34px] h-[58px] rounded-full border border-cyan-400/30 flex justify-center p-2 bg-white/5 backdrop-blur-lg">

          <motion.div
            animate={{ y: [0, 18, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="w-2 h-2 bg-cyan-400 rounded-full mt-1"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;