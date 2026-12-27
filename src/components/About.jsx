import { motion } from "framer-motion";
import { FaUserAlt } from "react-icons/fa";

const fadeIn = (direction = "up", delay = 0) => ({
  initial: {
    opacity: 0,
    x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
    y: direction === "up" ? 25 : direction === "down" ? -25 : 0,
  },
  whileInView: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
  viewport: { once: true, margin: "-60px" },
});

export default function About() {
  return (
    <section
      className="px-5 lg:px-28 py-10 lg:py-16 flex justify-between gap-8 flex-col lg:flex-row"
      id="about"
      aria-label="About me"
    >
      <motion.div className="lg:w-1/2" {...fadeIn("left")}>
        <img src="/assets/about-me.svg" alt="About Avdesh Jadon - Software Developer and Tester illustration" loading="lazy" />
      </motion.div>
      <motion.div className="lg:w-1/2" {...fadeIn("right", 0.15)}>
        <h2 className="lg:text-3xl text-2xl mt-4 lg:mt-0 font-light flex items-center gap-3">
          <FaUserAlt size={22} className="text-black" />
          <span>
            About <span className="font-medium">Me</span>
          </span>
        </h2>
        <motion.p {...fadeIn("up", 0.2)} className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-6 font-light leading-relaxed">
          I am a Dedicated Software Professional in the making, currently pursuing my B.Tech in Artificial Intelligence &amp; Data Science at MKCE. My technology journey began in 2023, when I started my undergraduate studies and developed a strong interest in software, data, and emerging technologies.
        </motion.p>

        <motion.p {...fadeIn("up", 0.3)} className="text-[#71717A] text-sm/6 lg:text-base mt-6 lg:mt-8 font-light leading-relaxed">
          Since then, I have built a strong foundation in Java and Python, along with core Data Science concepts and SQL. I have also gained practical exposure to IBM tools and software testing tools, which has helped me understand different stages of the technology and software lifecycle.
        </motion.p>

        <motion.p {...fadeIn("up", 0.4)} className="text-[#71717A] text-sm/6 lg:text-base mt-6 lg:mt-8 font-light leading-relaxed">
          Through academic projects, internship experience, and self-driven learning, I have developed a strong problem-solving mindset, attention to detail, adaptability, and eagerness to learn. I enjoy applying what I learn to practical challenges and continuously improving my technical capabilities.

          I am looking for opportunities where I can learn from experienced professionals, contribute to real-world projects, and grow alongside the organisation. My goal is to build a successful career as a versatile, reliable, and continuously evolving software professional.
        </motion.p>
      </motion.div>
    </section>
  );
}
