import { motion } from "framer-motion"
import { useState } from "react"
import { FaGraduationCap, FaSchool, FaBriefcase } from "react-icons/fa"
import ugVideo from "../../certificates/ug.mp4"
import higherSecondaryVideo from "../../certificates/higher secondary.mp4"
import highSchoolVideo from "../../certificates/high school.mp4"

const education = [
  {
    title: "Undergraduate",
    stage: "Adult Stage",
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "M. Kumarasamy College of Engineering",
    place: "Karur",
    result: "Current CGPA: 7.9",
    video: ugVideo,
    logo: "/assets/profiles/logo1.png",
    accent: "#006699",
    cardText: "Focused on emerging tech, analytics, and software problem solving.",
    icon: FaGraduationCap,
  },
  {
    title: "Higher Secondary",
    stage: "Teen Stage",
    degree: "Biology - Mathematics Group",
    institution: "Selvam Higher Secondary School",
    place: "Namakkal",
    result: "Percentage: 81.5%",
    video: higherSecondaryVideo,
    logo: "/assets/profiles/logo2.png",
    accent: "#7c3aed",
    cardText: "Built a strong base in science fundamentals and mathematics discipline.",
    icon: FaSchool,
  },
  {
    title: "SSLC",
    stage: "School Stage",
    degree: "Secondary School Leaving Certificate",
    institution: "Municipal High School",
    place: "Namakkal",
    result: "Percentage: 90%",
    video: highSchoolVideo,
    logo: "/assets/profiles/logo3.png",
    accent: "#10b981",
    cardText: "Strong academic foundation and dedication during early schooling years.",
    icon: FaBriefcase,
  },
]

export default function Education() {
  const [activeIndex] = useState(1)

  const defaultEmphasis = {
    0: { isActive: true, isLeft: true },
    1: { isActive: true, isLeft: false },
    2: { isActive: true, isLeft: true },
  }

  const figureConfig = {
    0: { scale: 1.12, head: 44, body: 96, label: "Adult" },
    1: { scale: 0.9, head: 34, body: 72, label: "16 yrs" },
    2: { scale: 0.68, head: 26, body: 56, label: "14 yrs" },
  }

  const current = figureConfig[activeIndex]

  return (
    <section
      id="education"
      className="relative px-5 py-16 lg:px-28 lg:py-24"
      aria-label="Education timeline"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <span className="mb-3 block text-center text-[10px] font-normal uppercase tracking-[0.28rem] text-black/40">
            Academic journey
          </span>
          <h2 className="text-2xl font-light lg:text-4xl flex items-center justify-center gap-3 text-center">
            <FaGraduationCap size={24} className="text-black" />
            <span>
              My <span className="font-medium">Education</span>
            </span>
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-black/10 lg:block" />

          <div className="space-y-8 lg:space-y-12">
            {education.map((item, index) => {
              const isActive = defaultEmphasis[index]?.isActive ?? (activeIndex === index)
              const isPast = activeIndex > index
              const isLeft = defaultEmphasis[index]?.isLeft ?? (index % 2 === 0)

              return (
                <motion.article
                  key={item.title}
                  animate={{
                    opacity: isActive ? 1 : isPast ? 0.7 : 0.4,
                    x: isActive ? 0 : isLeft ? -12 : 12,
                    scale: isActive ? 1 : 0.98,
                    filter: isActive ? "saturate(1)" : "saturate(0.65)",
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)]"
                >
                  <div className={`relative z-10 w-full max-w-[480px] rounded-[1.6rem] bg-white/80 p-5 shadow-[0_12px_24px_rgba(15,23,42,0.03)] transition-all duration-500 ${
                    isLeft
                      ? "lg:col-start-1 lg:row-start-1 lg:justify-self-end"
                      : "lg:col-start-3 lg:row-start-1 lg:justify-self-start"
                  } ${isActive ? "scale-[1.01]" : ""}`}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white/80 p-2 shadow-sm">
                          <img src={item.logo} alt={`${item.title} logo`} className="h-full w-full object-contain" loading="lazy" />
                        </div>
                        <h3 className="text-xl font-medium text-black">{item.title}</h3>
                      </div>
                      <span className="rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2rem] text-black/50">
                        {index + 1}
                      </span>
                    </div>

                    <div className="space-y-3 border-l border-black/6 pl-3">
                      <p className="text-base font-medium text-black">{item.degree}</p>
                      <p className="text-sm text-black/75">{item.institution}</p>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-black/60">
                        <span>{item.place}</span>
                        <span className="h-1 w-1 rounded-full bg-black/25" />
                        <span className="font-medium text-[#006699]">{item.result}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-black/55">{item.cardText}</p>
                    </div>
                  </div>

                  <div className={`relative h-64 overflow-hidden lg:row-start-1 lg:h-auto ${
                    isLeft ? "lg:col-start-3" : "lg:col-start-1"
                  }`}>
                    <video
                      src={item.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-contain object-center mix-blend-multiply"
                    />
                  </div>

                  <div className="absolute left-1/2 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-white text-black shadow-[0_10px_24px_rgba(0,0,0,0.12)] lg:flex">
                    <item.icon size={22} color="#000000" />
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
