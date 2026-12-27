import { motion } from "framer-motion"
import { FaBriefcase, FaCalendarAlt } from "react-icons/fa"
import kaashivLogo from "../../certificates/kaashiv.jpg"
import zerameLogo from "../../certificates/zerame.png"
import algolyfLogo from "../../certificates/algolyf.webp"

const internships = [
  {
    company: "Kaashiv Info-Tech",
    location: "Chennai",
    duration: "1 Month (Dec-2024)",
    highlight: "Data Science Intern",
    logo: kaashivLogo,
    subLogo: "INFO-TECH",
    accent: "#1d4ed8",
    technologies: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "Jupyter Notebook", logo: "https://cdn.simpleicons.org/jupyter/F37626" },
      { name: "Pandas", logo: "https://cdn.simpleicons.org/pandas/150458" },
      { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/013243" },
      { name: "Seaborn", logo: "https://seaborn.pydata.org/_static/logo-mark-lightbg.svg" },
      { name: "Matplotlib", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg" },
    ],
    description: [
      "Completed hands-on software development training with real-time project work.",
      "Practiced web development through guided exercises and mini-projects.",
      "Learned industry tools, coding practices, and project workflows.",
    ],
  },
  {
    company: "Zerame Info-Tech",
    location: "Coimbatore",
    duration: "1 Month (July 2025)",
    highlight: "Web Development Intern",
    logo: zerameLogo,
    subLogo: "INFO-TECH",
    accent: "#7c3aed",
    technologies: [
      { name: "HTML", logo: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
    ],
    description: [
      "Built basic frontend features during a web development internship.",
      "Practiced structuring web pages and applying development skills professionally.",
      "Built confidence applying web development skills in a professional environment.",
    ],
  },
  {
    company: "Algolyf",
    duration: "Present",
    highlight: "Junior Software Development Associate",
    logo: algolyfLogo,
    accent: "#111827",
    current: true,
    technologies: [
      { name: ".NET / ASP.NET Web API", logo: "https://cdn.simpleicons.org/dotnet/512BD4" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
    ],
    description: [
      "Currently working as a Junior Software Development Associate at Algolyf.",
      "Developing APIs with ASP.NET Web API and PostgreSQL, plus React frontend features.",
    ],
  },
]

export default function InternshipExperience() {
  return (
    <section
      id="internships"
      className="relative overflow-hidden px-5 py-20 lg:px-28 lg:py-28"
      aria-label="Internship experience"
    >
      <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-violet-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24rem] text-black/45">
              <FaBriefcase size={12} />
              Career journey
            </span>
            <h2 className="text-3xl font-light tracking-tight text-black sm:text-4xl lg:text-5xl">
              Internship <span className="font-semibold">experience</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-black/50 sm:text-base">
              A snapshot of the teams, roles, and technologies shaping my career.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3.5 py-2 text-xs font-medium text-black/55 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-black/45" />
            {String(internships.length).padStart(2, "0")} experiences
          </span>
        </motion.div>

        <div className="mx-auto max-w-6xl overflow-x-auto scrollbar-hide lg:overflow-visible">
          <div className="relative flex w-max gap-8 py-3 before:absolute before:inset-x-0 before:top-1/2 before:border-t-2 before:border-dashed before:border-slate-300 lg:w-full">
            {internships.map((item, index) => (
                <motion.article
                    key={item.company}
                    whileHover={{ y: -7 }}
                    whileTap={{ scale: 0.985 }}
                    className={`internship-card group relative z-10 flex min-h-[430px] w-[350px] shrink-0 flex-col overflow-hidden rounded-[1.75rem] border p-4 shadow-[0_14px_40px_rgba(15,23,42,0.08)] transition-shadow duration-300 lg:w-auto lg:min-w-0 lg:flex-1 ${
                      item.current
                        ? "border-emerald-500/20 bg-white text-zinc-900 hover:shadow-[0_24px_55px_rgba(16,185,129,0.18)]"
                        : "border-black/[0.08] bg-white text-zinc-900 hover:shadow-[0_22px_50px_rgba(15,23,42,0.16)]"
                    }`}
                  >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-500 group-hover:scale-x-100 ${
                      item.current ? "scale-x-100 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" : "scale-x-0"
                    }`}
                    style={item.current ? undefined : { backgroundColor: item.accent }}
                  />
                  <div className="flex h-full flex-col pt-2 text-left" dir="ltr">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-black/30">
                        {String(index + 1).padStart(2, "0")} / EXPERIENCE
                      </span>
                      {item.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-800">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                          </span>
                          Current
                        </span>
                      )}
                    </div>
                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className={`flex shrink-0 items-center justify-center overflow-hidden p-2 transition-transform duration-300 group-hover:rotate-2 group-hover:scale-105 ${
                          item.current
                            ? "h-24 w-24 rounded-2xl bg-transparent"
                            : item.company === "Zerame Info-Tech"
                              ? "h-28 w-28 rounded-full"
                              : "h-16 w-16 rounded-full"
                        }`}
                      >
                        <img
                          src={item.logo}
                          alt={`${item.company} logo`}
                          className={`h-full w-full object-contain ${item.current ? "" : "rounded-full"}`}
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-semibold tracking-tight text-black">
                          {item.company}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-black/45">
                          {item.location && <span>{item.location}</span>}
                          {item.location && <span aria-hidden="true">·</span>}
                          <span className="inline-flex items-center gap-1">
                            <FaCalendarAlt size={10} />
                            {item.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={`mb-4 border-l-2 py-1 pl-3 ${item.current ? "border-emerald-500" : "border-black/20"}`}>
                      <p className="text-sm font-medium leading-snug text-black/80">
                        {item.highlight}
                      </p>
                    </div>

                    <ul className="space-y-2 text-[13px] leading-snug text-black/55">
                      {item.description.map((point, pointIndex) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: pointIndex * 0.08 }}
                          className="flex gap-2"
                        >
                          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${item.current ? "bg-emerald-500" : "bg-black/35"}`} />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {item.technologies && (
                      <div
                        className="mt-auto border-t border-black/[0.07] pt-4"
                        aria-label={`Technology stack for ${item.company}`}
                      >
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-black/35">
                          Tech stack
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((technology, technologyIndex) => (
                            <motion.span
                              key={technology.name}
                              title={technology.name}
                              whileHover={{ y: -3, scale: 1.06 }}
                              whileTap={{ scale: 0.94 }}
                              transition={{ duration: 0.2, delay: technologyIndex * 0.02 }}
                              className="flex h-10 w-10 cursor-default items-center justify-center rounded-lg border border-black/10 bg-white p-1.5 shadow-sm"
                            >
                              <img
                                src={technology.logo}
                                alt={technology.name}
                                className="h-full w-full object-contain"
                                loading="lazy"
                              />
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
