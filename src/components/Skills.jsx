import { motion } from "framer-motion"
import { SiSelenium, SiTensorflow, SiPandas, SiApachespark } from "react-icons/si"
import { FaGitAlt, FaDatabase, FaChartBar, FaTools, FaCode } from "react-icons/fa"

const programming = [
  { name: "HTML", icon: "img:https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", color: "#E34F26" },
  { name: "Vanilla CSS", icon: "img:https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", color: "#1572B6" },
  { name: "Tailwind CSS", icon: "img:https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#06B6D4" },
  { name: "Bootstrap", icon: "img:https://cdn.simpleicons.org/bootstrap/7952B3", color: "#7952B3" },
  { name: "React", icon: "img:https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
  { name: "Java", icon: "img:https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", color: "#007396" },
  { name: "Python", icon: "img:https://images.icon-icons.com/2699/PNG/512/python_logo_icon_168886.png", color: "#3776AB" },
  { name: "SQL", icon: "img:https://assets.pipedream.net/s.v0/app_1YMhwo/logo/orig", color: "#4479A1" },
  { name: "PostgreSQL", icon: "img:https://cdn.simpleicons.org/postgresql/4169E1", color: "#4169E1" },
]

const tools = [
  { name: "Selenium", icon: "img:https://www.angleritech.com/wp-content/uploads/2017/09/selenium-logo.png", color: "#43B02A" },
  { name: "TestNG", icon: "img:https://miro.medium.com/v2/resize:fit:1400/1*4BHz11q6OIX4z8FqtZjjSg.png", color: "#2C4F7C" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
  { name: ".NET", icon: "img:https://cdn.simpleicons.org/dotnet/512BD4", color: "#512BD4" },
  { name: "Pandas", icon: SiPandas, color: "#150458" },
  { name: "Power BI", icon: "img:https://5.imimg.com/data5/SELLER/Default/2022/1/IQ/JI/NZ/112588722/pngwing-com-2--500x500.png", color: "#F2C811" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "Apache Spark", icon: "img:https://hermes.dio.me/articles/cover/e4e5647a-5da8-4469-b13f-38efeb8b35fe.png", color: "#E25A1C" },
  { name: "IBM SPSS", icon: "img:https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", color: "#006699" },
  { name: "IBM Cognos", icon: "img:https://www.element61.be/sites/default/files/img_competences/IBM%2520Cognos.png", color: "#006699" },
]

function MarqueeRow({ items, duration = 20, iconSize = 96, itemWidth = 112, itemGap = 0 }) {
  const doubled = [...items, ...items]

  return (
    <div className="marquee w-full overflow-hidden">
      <div
        className="marquee__track"
        style={{
          animationDuration: `${duration}s`,
          "--item-width": `${itemWidth}px`,
          "--item-gap": `${itemGap}px`,
        }}
      >
        {doubled.map((it, idx) => (
          <div key={it.name + idx} className="marquee__item flex-none flex flex-col items-center justify-center">
            <div style={{ color: it.color }} className="mb-2">
              {(() => {
                const Icon = it.icon
                if (typeof Icon === 'string' && Icon.startsWith('img:')) {
                  const src = Icon.slice(4)
                  return <img loading="eager" src={src} alt={it.name} style={{ width: iconSize, height: iconSize, objectFit: 'contain' }} />
                }
                return <Icon size={iconSize} color={it.color} />
              })()}
            </div>
            <div className="text-sm font-medium text-black">{it.name}</div>
          </div>
        ))}
      </div>
      <style>{`
        .marquee{overflow:hidden}
        .marquee__track{width:200%;display:flex;align-items:stretch;gap:var(--item-gap);animation-name:scrollMarquee;animation-timing-function:linear;animation-iteration-count:infinite}
        .marquee__track:hover{animation-play-state:paused}
        .marquee__item{flex:0 0 var(--item-width);box-sizing:border-box}
        .marquee__item img{display:block}
        @keyframes scrollMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
      `}</style>
    </div>
  )
}



export default function Skills() {
  return (
    <section className="mt-6 lg:mt-20 pb-10 lg:pb-20 px-5 lg:px-16 mx-auto max-w-[1400px]" id="skills" aria-label="Technical skills">
      <motion.h2
        className="text-2xl lg:text-3xl text-center font-light flex items-center justify-center gap-3"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <FaCode size={22} className="text-black" />
        <span>
          Technical <span className="font-medium">Skills</span>
        </span>
      </motion.h2>

      <div className="mt-8">
        <h3 className="text-lg lg:text-xl font-medium mb-4">Programming Skills</h3>
        <MarqueeRow items={programming} duration={12} iconSize={96} itemWidth={104} />
      </div>

      <div className="mt-6">
        <h3 className="text-lg lg:text-xl font-medium mb-4">Tools & Frameworks</h3>
        <MarqueeRow items={tools} duration={18} iconSize={96} />
      </div>
    </section>
  )
}
