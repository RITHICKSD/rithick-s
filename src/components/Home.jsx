import { motion } from "framer-motion"
import { IoLogoLinkedin } from "react-icons/io5"
import { BiLogoGmail } from "react-icons/bi"
import { BsGithub } from "react-icons/bs"
import { TypeAnimation } from "react-type-animation"
import ThreeBackground from "./ThreeBackground"
import imagemeePic from '../../certificates/imagemee.png'
import {
  SiPython, SiReact, SiJavascript, SiHtml5, SiCss3,
  SiNodedotjs, SiMysql, SiTensorflow, SiNumpy, SiFigma,
  SiGit, SiGithub,
} from "react-icons/si"
import { FaJava } from "react-icons/fa"

// ── Upper Body Orbit Icons ──
const upperRingIcons = [
  { Icon: SiPython, label: "Python" },
  { Icon: FaJava, label: "Java" },
  { Icon: SiReact, label: "React" },
  { Icon: SiJavascript, label: "JavaScript" },
  { Icon: SiHtml5, label: "HTML5" },
  { Icon: SiCss3, label: "CSS3" },
]

// ── Lower Body Orbit Icons ──
const lowerRingIcons = [
  { Icon: SiNodedotjs, label: "Node.js" },
  { Icon: SiGit, label: "Git" },
  { Icon: SiMysql, label: "MySQL" },
  { Icon: SiTensorflow, label: "TensorFlow" },
  { Icon: SiNumpy, label: "NumPy" },
  { Icon: SiFigma, label: "Figma" },
  { Icon: SiGithub, label: "GitHub" },
]

// Orbit Ring Component around Standing Pose
function OrbitRingStanding({ icons, rx, ry, iconSize = 22, animClass }) {
  return (
    <div
      className={animClass}
      style={{
        position: "absolute",
        top: "48%", left: "50%",
        width: rx * 2, height: ry * 2,
        marginTop: -ry, marginLeft: -rx,
        borderRadius: "50%",
        pointerEvents: "none",
      }}
    >
      {icons.map((item, i) => {
        const angle = (360 / icons.length) * i
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              width: iconSize + 16,
              height: iconSize + 16,
              marginTop: -(iconSize + 16) / 2,
              marginLeft: -(iconSize + 16) / 2,
              transform: `rotate(${angle}deg) translateX(${rx}px) rotate(-${angle}deg)`,
              pointerEvents: "auto",
            }}
          >
            {/* Counter-spin wrapper so icon stays upright */}
            <div
              className={`${animClass}-icon`}
              style={{
                width: "100%", height: "100%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "#fff",
                borderRadius: "50%",
                border: "1.5px solid rgba(0,0,0,0.12)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              title={item.label}
            >
              <item.Icon size={iconSize} color="#111" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function HeroRightPanel() {
  return (
    <div
      className="relative w-full flex items-center justify-center overflow-visible"
      style={{ minHeight: 580 }}
    >
      {/* ── Keyframe Animations ── */}
      <style>{`
        @keyframes orbitCWStanding  { from{transform:rotate(0deg)}   to{transform:rotate(360deg)}  }
        @keyframes orbitCCWStanding { from{transform:rotate(0deg)}   to{transform:rotate(-360deg)} }
        @keyframes floatStanding    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

        .upper-orbit-stand      { animation: orbitCWStanding  20s linear infinite; }
        .upper-orbit-stand-icon { animation: orbitCCWStanding 20s linear infinite; }

        .lower-orbit-stand      { animation: orbitCCWStanding 28s linear infinite; }
        .lower-orbit-stand-icon { animation: orbitCWStanding  28s linear infinite; }

        .standing-figure        { animation: floatStanding 4s ease-in-out infinite; }

        .ultrahd-photo {
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          transform: translateZ(0);
        }
      `}</style>

      {/* ── Ambient Radial Backlight Glow ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: 440, height: 440,
          background: "radial-gradient(circle, rgba(0,0,0,0.035) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      {/* ── Inner Skill Orbit Ring ── */}
      <OrbitRingStanding
        icons={upperRingIcons}
        rx={180}
        ry={180}
        iconSize={22}
        animClass="upper-orbit-stand"
      />

      {/* ── Outer Skill Orbit Ring ── */}
      <OrbitRingStanding
        icons={lowerRingIcons}
        rx={245}
        ry={245}
        iconSize={24}
        animClass="lower-orbit-stand"
      />

      {/* ── Full Standing Figure (Ultra HD, No Circle Mask, High Sharpness) ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-end"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="standing-figure relative flex flex-col items-center">
          {/* Full standing photo image */}
          <img
            src={imagemeePic}
            alt="Rithick S – Software Professional Standing Pose"
            className="ultrahd-photo h-[480px] sm:h-[530px] lg:h-[560px] w-auto object-contain select-none pointer-events-none"
            loading="eager"
          />

          {/* Realistic Floor Shadow beneath shoes */}
          <div
            className="w-48 h-3.5 rounded-full mt-[-6px] pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0) 75%)",
              filter: "blur(3px)",
            }}
          />
        </div>
      </motion.div>
    </div>
  )
}

const socials = [
  { Icon: BiLogoGmail, link: "mailto:saravananrithik2006@gmail.com", label: "Email" },
  { Icon: IoLogoLinkedin, link: "https://www.linkedin.com/in/rithick-s-389441290/", label: "LinkedIn" },
  { Icon: BsGithub, link: "https://github.com/RITHICKSD", label: "GitHub" },
]

const stagger = {
  animate: { transition: { staggerChildren: 0.12 } }
}
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}

export default function Home() {
  return (
    <section className="mt-20 relative" id="home" aria-label="Hero section">
      <div className="hidden lg:block"><ThreeBackground /></div>
      <div className="flex justify-between py-10 items-center px-5 lg:px-28 lg:flex-row flex-col-reverse relative z-10">
        <motion.div
          className="lg:w-[45%]"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeUp} className="text-2xl lg:text-4xl flex flex-col mt-8 lg:mt-0 gap-2 lg:gap-5 text-nowrap font-light">
            <h1><TypeAnimation sequence={["Hello I am Rithick S", 2000, "", 500]} speed={40} deletionSpeed={50} style={{ fontWeight: 400 }} repeat={Infinity} /></h1>
            <h2><span className="font-medium">Software</span> <span className="text-white font-medium" style={{ WebkitTextStroke: "1px black" }}>Professional</span></h2>
            <h2>Crafting vibes &amp; code —</h2>
            <h3 className="font-medium">Gen Z Techie</h3>
          </motion.div>
          <motion.p variants={fadeUp} className="text-[#71717A] text-sm lg:text-base mt-5 font-light leading-relaxed">Passionate about technology, I specialize in Data Analytics, Software Testing, and Web Development. I'm focused on building innovative solutions and continuously expanding my skills.</motion.p>
          <motion.div variants={fadeUp} className="flex items-center gap-x-5 mt-10 lg:mt-14">
            {socials.map(({ Icon, link, label }, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={label}
                className="p-2 lg:p-3 rounded border-2 border-black transition-colors duration-300"
                whileHover={{ scale: 1.1, backgroundColor: "#000", color: "#fff" }}
                whileTap={{ scale: 0.92 }}
              >
                <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          className="lg:w-[55%] w-full flex justify-center lg:justify-end pl-12 translate-x-4"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <HeroRightPanel />
        </motion.div>
      </div>
    </section>
  )
}
