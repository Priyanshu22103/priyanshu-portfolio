import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "about",
    "skills",
    "projects",
    "contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 pt-5">

      <div className="container-main">

        <div className="flex items-center justify-between px-7 py-4 rounded-2xl border border-white/10 bg-[#0b1120]/70 backdrop-blur-xl">

          <Link
            to="home"
            smooth={true}
            duration={500}
            className="cursor-pointer"
          >
            <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 text-transparent bg-clip-text">
              Priyanshu
            </h1>
          </Link>

          <ul className="hidden md:flex items-center gap-10 text-[16px] font-medium">

            {navItems.map((item) => (

              <li key={item}>

                <Link
                  to={item}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="cursor-pointer capitalize text-gray-300 hover:text-cyan-300 transition duration-300"
                >
                  {item}
                </Link>

              </li>

            ))}

          </ul>

          <button
            className="md:hidden text-2xl text-cyan-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {menuOpen && (

          <div className="md:hidden mt-4 rounded-2xl border border-white/10 bg-[#0b1120]/95 backdrop-blur-xl p-6 space-y-5">

            {navItems.map((item) => (

              <Link
                key={item}
                to={item}
                smooth={true}
                duration={500}
                offset={-80}
                onClick={() => setMenuOpen(false)}
                className="block capitalize text-lg text-gray-300 hover:text-cyan-300 transition duration-300 cursor-pointer"
              >
                {item}
              </Link>

            ))}

          </div>

        )}

      </div>

    </nav>
  );
}

export default Navbar;