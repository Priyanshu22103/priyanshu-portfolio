import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
} from "react-icons/fa";

function About() {

  const cards = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      desc: "Creating modern responsive interfaces using React with smooth animations and premium UI experiences.",
    },

    {
      icon: <FaLaptopCode />,
      title: "Full Stack Projects",
      desc: "Building scalable applications using React, Java, JSP/Servlets, and MySQL with reusable architecture.",
    },

    {
      icon: <FaDatabase />,
      title: "Backend & Database",
      desc: "Working with APIs, authentication systems, MySQL databases, and backend logic for optimized applications.",
    },
  ];

  return (
    <section
      id="about"
      className="py-28 relative overflow-hidden"
    >

      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="container-main relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="text-cyan-300 uppercase tracking-[6px] font-semibold mb-5 text-sm">
            Introduction
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 text-transparent bg-clip-text">
              Me
            </span>
          </h2>

          <div className="w-28 h-[4px] rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 mb-8"></div>

          <p className="text-gray-300 text-lg leading-[2rem] max-w-5xl">
            I am a Computer Science graduate from GIET University with
            hands-on experience in Full Stack Development, ReactJS,
            Java, JSP/Servlets, MySQL, and Data Analytics.
            I enjoy building scalable web applications and
            modern user experiences with clean code.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

          {cards.map((card, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="relative group"
            >

              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-cyan-400/30 to-purple-500/30 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

              <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[28px] p-8 h-full">

                <div className="w-18 h-18 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-3xl text-cyan-300 mb-6">
                  {card.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white">
                  {card.title}
                </h3>

                <p className="text-gray-400 leading-8">
                  {card.desc}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default About;