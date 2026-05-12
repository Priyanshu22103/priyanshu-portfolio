import { motion } from "framer-motion";

function Skills() {

  const skills = [
    "ReactJS",
    "Java",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "MySQL",
    "SQL",
    "JSP",
    "Servlets",
    "Power BI",
    "OOP",
    "Problem Solving",
  ];

  return (
    <section
      id="skills"
      className="relative py-28 overflow-hidden"
    >

      <div className="container-main">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="text-cyan-300 uppercase tracking-[5px] mb-4 text-sm">
            My Skills
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
            Technologies{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 text-transparent bg-clip-text">
              I Work With
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            A combination of frontend, backend, database,
            and analytical technologies used to build scalable
            and modern applications.
          </p>

        </motion.div>

        <div className="flex flex-wrap justify-center gap-5 mt-20">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                y: -5,
              }}
              className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-[17px] font-medium text-gray-200 hover:border-cyan-400/40 hover:text-cyan-300 transition duration-300 cursor-pointer"
            >
              {skill}
            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;