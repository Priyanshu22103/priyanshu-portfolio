// ParticlesBackground.jsx

import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function ParticlesBackground() {

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="fixed inset-0 -z-10"
      options={{
        fullScreen: {
          enable: false,
        },

        background: {
          color: {
            value: "#050816",
          },
        },

        fpsLimit: 60,

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
          },

          modes: {
            grab: {
              distance: 140,
              links: {
                opacity: 0.4,
              },
            },
          },
        },

        particles: {
          number: {
            value: 65,
            density: {
              enable: true,
              area: 800,
            },
          },

          color: {
            value: [
              "#22d3ee",
              "#60a5fa",
              "#c084fc",
            ],
          },

          links: {
            enable: true,
            distance: 140,
            color: "#22d3ee",
            opacity: 0.12,
            width: 1,
          },

          move: {
            enable: true,
            speed: 1,
            direction: "none",
            outModes: {
              default: "bounce",
            },
          },

          opacity: {
            value: 0.5,
          },

          size: {
            value: { min: 1, max: 4 },
          },
        },

        detectRetina: true,
      }}
    />
  );
}

export default ParticlesBackground;