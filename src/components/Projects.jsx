import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TbExternalLink, TbX } from "react-icons/tb"
import { BsGithub } from "react-icons/bs"
import { FaBrain, FaChartLine, FaDatabase, FaMicrochip, FaSearch } from "react-icons/fa"

const projects = [
  {
    id: 1,
    title: "Solar Digital Twin – Predictive Maintenance",
    category: "IoT • ML • Predictive Analytics",
    image: "https://static0.howtogeekimages.com/wordpress/wp-content/uploads/2025/05/solar_panels_on_a_house_being_monitored_by_an_app.png?w=1600&h=900&fit=crop",
    description: "Digital twin model for monitoring and optimizing solar panel performance with predictive maintenance.",
    features: ["Real-time telemetry", "Image-based fault detection", "Predictive maintenance", "Performance optimization"],
    tech: ["Python", "IoT", "Machine Learning", "Predictive Analytics"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    id: 2,
    title: "Crime Rate Prediction using Apache Spark",
    category: "Big Data • Distributed ML",
    image: "https://cf-images.assettype.com/thequint/2020-01/f3f98bea-4f46-4534-8088-a6bc871e72f9/hero_image_3.jpg?auto=format,compress&fmt=webp&format=webp&w=1200&h=900&dpr=1.0",
    description: "Big data analytics pipeline to predict crime trends using Apache Spark for distributed processing and scalable modeling.",
    features: ["Distributed ETL", "Feature engineering at scale", "Time-series forecasting", "Clustered model training"],
    tech: ["Apache Spark", "Python", "Big Data", "Data Mining"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    id: 3,
    title: "Inspire Me Mobile App",
    category: "Android • UX",
    image: "https://rithick-portfolio-two.vercel.app/projects/inspireme.jpg",
    description: "An inspiring mobile application for Android with modern features and delightful UX to surface daily motivational content.",
    features: ["Offline caching", "Personalized feeds", "Animations & gestures", "Deep linking"],
    tech: ["Kotlin", "Java", "Android SDK"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    id: 4,
    title: "Powerhouse",
    category: "Real-time • Embedded • Dashboard",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_uYhbk3CuhpM6AlyhdSqLE3WbdxKdyn6TFuHYmamUCenCpTusE5_ba0dI&s=10",
    description: "Real-time electricity visualization system for household appliances with live telemetry and consumption predictions.",
    features: ["Live telemetry", "Appliance-level breakdown", "Usage forecasting", "Optimization suggestions"],
    tech: ["React", "Kotlin", "Arduino IDE", "ESP32"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    id: 5,
    title: "Prescription Analysis",
    category: "Healthcare • Analytics",
    image: "https://emedia1.nhs.wales/NWSSP/cache/file/5CE47687-C018-477F-837E2A173C56E3CB_carouselimage.png",
    description: "Analyze prescription data to reveal patterns, common medicines, and doctor-wise prescribing trends for better healthcare decisions.",
    features: ["Prescription pattern discovery", "Drug frequency reports", "Doctor-wise analytics", "Interactive dashboards"],
    tech: ["HTML5", "CSS3", "JavaScript", "IBM Cognos Analytics"],
    liveUrl: "",
    codeUrl: "",
  },
]

const projectTechLogos = {
  Python: { src: "https://cdn.simpleicons.org/python/3776AB" },
  IoT: { Icon: FaMicrochip, color: "#2563EB" },
  "Machine Learning": { Icon: FaBrain, color: "#7C3AED" },
  "Predictive Analytics": { Icon: FaChartLine, color: "#16A34A" },
  "Apache Spark": { src: "https://cdn.simpleicons.org/apachespark/E25A1C" },
  "Big Data": { Icon: FaDatabase, color: "#2563EB" },
  "Data Mining": { Icon: FaSearch, color: "#0F766E" },
  Kotlin: { src: "https://cdn.simpleicons.org/kotlin/7F52FF" },
  Java: { src: "https://cdn.simpleicons.org/openjdk/000000" },
  "Android SDK": { src: "https://cdn.simpleicons.org/android/3DDC84" },
  React: { src: "https://cdn.simpleicons.org/react/61DAFB" },
  "Arduino IDE": { src: "https://cdn.simpleicons.org/arduino/00878F" },
  ESP32: { src: "https://cdn.simpleicons.org/espressif/E7352C" },
  HTML5: { src: "https://cdn.simpleicons.org/html5/E34F26" },
  CSS3: { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  JavaScript: { src: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  "IBM Cognos Analytics": { src: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
}

function ProjectTechStack({ technologies, compact = false }) {
  return (
    <div className={`flex flex-wrap ${compact ? "gap-1.5" : "gap-2 mb-6"}`}>
      {technologies.map((technology) => {
        const logo = projectTechLogos[technology]
        const Icon = logo.Icon

        return (
          <span
            key={technology}
            className={`inline-flex items-center gap-1.5 rounded-md border border-black/10 ${
              compact
                ? "bg-black/[0.04] px-2 py-1 text-[11px] text-black/70"
                : "bg-white px-3 py-1.5 text-xs text-black"
            }`}
          >
            {Icon ? (
              <Icon size={compact ? 15 : 19} color={logo.color} aria-hidden="true" />
            ) : (
              <img
                src={logo.src}
                alt=""
                aria-hidden="true"
                className={`${compact ? "h-4 w-4" : "h-5 w-5"} object-contain`}
                loading="lazy"
              />
            )}
            <span>{technology}</span>
          </span>
        )
      })}
    </div>
  )
}

const Card = ({ project, onSelect }) => (
  <motion.div
    className="flex-shrink-0 w-[300px] sm:w-[350px] lg:w-[380px] cursor-pointer group flex flex-col h-[560px] sm:h-[640px] lg:h-[680px]"
    onClick={() => onSelect(project)}
    whileHover={{ y: -6 }}
    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className="h-full rounded-2xl border border-black/8 p-0 overflow-hidden relative transition-all duration-400 hover:shadow-2xl hover:scale-[1.01] flex flex-col">
      {project.image && (
        <div className="w-full h-48 sm:h-56 overflow-hidden bg-black/5 relative flex-none">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
      )}
      <div className="flex-1 p-5 sm:p-6 bg-white flex flex-col">
        <div className="flex justify-between items-start"><span className="text-[10px] font-normal tracking-widest uppercase text-black/40">{project.category}</span><span className="text-xs font-mono text-black/20">{String(project.id).padStart(2, "0")}</span></div>
        <h3 className="text-lg sm:text-xl font-medium mt-3">{project.title}</h3>
        <p className="text-black/50 text-sm mt-3 line-clamp-3 font-light leading-relaxed">{project.description}</p>
        <div className="mt-4">
          <ProjectTechStack technologies={project.tech} compact />
        </div>
        <div className="mt-auto pt-4 border-t border-black/5 flex justify-between items-center">
          <span className="text-black/40 group-hover:text-black text-sm font-light transition-colors duration-300">View Details →</span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="p-2 rounded-full bg-black text-white transition-transform duration-200 hover:scale-110" aria-label={`Live demo of ${project.title}`}><TbExternalLink size={14} /></a>}
            {project.codeUrl ? (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="p-2 rounded-full border border-black/20 hover:bg-black hover:text-white hover:border-black transition-all duration-300" aria-label={`Source code of ${project.title}`}><BsGithub size={14} /></a>
            ) : (
              <div className="p-2 rounded-full border border-black/10 text-black/30 text-[12px]">Private</div>
            )}
          </div>
        </div>
      </div>
    </div>
  </motion.div>
)

const Modal = ({ project, onClose }) => project && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.92, opacity: 0, y: 24 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.92, opacity: 0, y: 24 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-4xl mx-4 sm:mx-8 glassmorphism rounded-2xl shadow-2xl p-6 relative border border-white/50 max-h-[90vh] overflow-auto"
      onClick={e => e.stopPropagation()}
    >
      <motion.button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-black/5 hover:bg-black hover:text-white transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Close modal"
      >
        <TbX size={16} />
      </motion.button>
      {project.image && <div className="w-full h-44 mb-4 overflow-hidden rounded-lg"><img src={project.image} alt={project.title} className="w-full h-full object-cover" /></div>}
      <span className="text-[10px] font-normal tracking-widest uppercase text-black/40">{project.category}</span>
      <h2 className="text-xl font-medium mt-2 mb-3">{project.title}</h2>
      <p className="text-black/60 text-sm mb-6 font-light leading-relaxed">{project.description}</p>
      <h4 className="text-[10px] font-normal tracking-widest uppercase text-black/40 mb-3">Features</h4>
      <div className="grid grid-cols-2 gap-2 mb-6">
        {project.features.map((f, i) => (
          <motion.div
            key={f}
            className="flex items-center gap-2 p-2.5 rounded-lg bg-black/[0.03]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
          >
            <div className="w-1 h-1 rounded-full bg-black/30" />
            <span className="text-xs text-black/60 font-light">{f}</span>
          </motion.div>
        ))}
      </div>
      <h4 className="text-[10px] font-normal tracking-widest uppercase text-black/40 mb-3">Stack</h4>
      <ProjectTechStack technologies={project.tech} />
      <div className="flex gap-3">
        {project.liveUrl && (
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black/90 hover:bg-black text-white text-sm font-normal shadow-md transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <TbExternalLink size={16} />Live
          </motion.a>
        )}
        <motion.a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-black/80 text-black/80 text-sm font-normal hover:bg-black hover:text-white hover:border-black transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <BsGithub size={16} />Code
        </motion.a>
      </div>
    </motion.div>
  </motion.div>
)

export default function Projects() {
  const [selected, setSelected] = useState(null)

  useEffect(() => { document.body.style.overflow = selected ? "hidden" : "" }, [selected])

  return (
    <>
      <section className="py-16 lg:py-24" id="projects" aria-label="Projects showcase">
        <div className="px-0 lg:px-0 mb-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div>
              <span className="text-[10px] font-normal tracking-widest uppercase text-black/40 block mb-2">Selected Work</span>
              <h2 className="text-2xl lg:text-4xl font-medium">Projects</h2>
            </div>
            <p className="text-black/40 text-sm max-w-xl font-light">Swipe to explore my work.</p>
          </div>
        </div>
        
        <div className="px-0 lg:px-0">
          <div className="overflow-hidden">
            <div className="relative">
              <div className="marquee" aria-hidden="false">
                <div
                  className="marquee__track flex items-stretch gap-5 lg:gap-6 pb-4 pr-5"
                  style={{ animationDuration: `${Math.max(12, projects.length * 6)}s` }}
                >
                  {projects.concat(projects).map((p, idx) => (
                    <Card key={`${p.id}-${idx}`} project={p} onSelect={setSelected} />
                  ))}
                </div>
              </div>
            </div>
            <style>{`
              .marquee{overflow:hidden}
              .marquee__track{width:200%;display:flex;align-items:stretch;animation-name:scrollMarquee;animation-timing-function:linear;animation-iteration-count:infinite}
              .marquee__track:hover{animation-play-state:paused}
              @keyframes scrollMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
            `}</style>
          </div>
        </div>
      </section>
      <AnimatePresence>{selected && <Modal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </>
  )
}
