import { motion } from "framer-motion";
import {
  FaReact,
  FaChartBar,
} from "react-icons/fa";

import {
  SiGooglemaps,
} from "react-icons/si";

function Projects() {

  const projects = [

    {
      icon: <FaReact />,
      title: "GIET University Portal",
      tech: ["ReactJS", "JSP", "Servlets", "MySQL"],
      desc: "Developed a responsive university portal with reusable React components and backend integration using Java Servlets and JSP.",
    },

    {
      icon: <SiGooglemaps />,
      title: "Waste Management System",
      tech: ["JavaScript", "MySQL", "Google Maps API"],
      desc: "Built a real-time waste tracking system using Google Maps API and GPS integration.",
    },

    {
      icon: <FaChartBar />,
      title: "Business Intelligence Dashboard",
      tech: ["SQL", "Power BI"],
      desc: "Created interactive dashboards with KPI visualization and real-time reporting.",
    },

  ];

  return (
    <section
      id="projects"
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
            My Work
          </p>

          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 text-transparent bg-clip-text">
              Projects
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Projects focused on full stack development,
            real-time systems, and data analytics.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-cyan-400/40 transition duration-500 group"
            >

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>

              <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black mb-7">
                {project.icon}
              </div>

              <h3 className="relative z-10 text-2xl font-bold mb-5 text-white">
                {project.title}
              </h3>

              <p className="relative z-10 text-gray-400 leading-relaxed mb-8 text-[16px]">
                {project.desc}
              </p>

              <div className="relative z-10 flex flex-wrap gap-3">

                {project.tech.map((tech, i) => (

                  <span
                    key={i}
                    className="px-4 py-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm font-medium"
                  >
                    {tech}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;