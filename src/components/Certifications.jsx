import { useEffect, useState } from "react"
import tcsImg from '../../certificates/tcs.jpg'
import infosysImg from '../../certificates/infosys.jpg'
import googleAddImg from '../../certificates/google add apps.jpg'
import stImg from '../../certificates/st.jpg'
import accentureImg from '../../certificates/accenture.jpg'

const certs = [
  { id: 1, title: "TCS MasterCraft DataPlus Overview", company: "TCS", file: tcsImg },
  { id: 2, title: "Infosys Ethical AI Course", company: "Infosys", file: infosysImg },
  { id: 3, title: "Google Add Apps Certification", company: "Google", file: googleAddImg },
  { id: 4, title: "Software Testing", company: "ST", file: stImg },
  { id: 5, title: "Digital Skills: Web Analytics", company: "Accenture", file: accentureImg },
]

function CertCard({ cert }) {
  const imgUrl = cert.file

  return (
    <div className="flex-shrink-0 w-[260px] sm:w-[300px] cursor-pointer group flex flex-col h-[420px]">
      <div className="h-full rounded-2xl border border-black/8 p-0 overflow-hidden relative transition-all duration-400 hover:shadow-2xl hover:scale-[1.01] flex flex-col">
        <div className="w-full h-56 overflow-hidden bg-black/5 relative flex-none">
          <img src={imgUrl} alt={`${cert.title} by ${cert.company}`} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 bg-white" />
        </div>
        <div className="flex-1 p-4 bg-white flex flex-col">
          <span className="text-[11px] font-normal tracking-widest uppercase text-black/40">Certificate</span>
          <h3 className="text-md font-medium mt-2 min-h-[48px] leading-tight">{cert.title}</h3>
          <p className="text-black/40 text-sm mt-2 min-h-[20px]">by {cert.company}</p>
          <div className="mt-auto pt-4 border-t border-black/5 flex items-center justify-center">
            <a href={imgUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="text-sm px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 w-full text-center max-w-[180px]">View Certificate</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Certifications() {
  const [items, setItems] = useState(certs)

  useEffect(() => {
    // ensure body scrolling unaffected
    return () => {}
  }, [])

  return (
    <section className="py-12 lg:py-16" id="certifications" aria-label="Certifications">
      <div className="px-0 lg:px-0 mb-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div>
            <span className="text-[10px] font-normal tracking-widest uppercase text-black/40 block mb-2">Professional Learning</span>
            <h2 className="text-2xl lg:text-3xl font-medium">Certifications</h2>
          </div>
          <p className="text-black/40 text-sm max-w-xl font-light">Selected certifications and course badges — click to view the certificate.</p>
        </div>
      </div>

      <div className="px-0 lg:px-0">
        <div className="overflow-hidden">
          <div className="relative">
            <div className="marquee" aria-hidden="false">
              <div
                className="marquee__track flex items-stretch gap-5 lg:gap-6 pb-4 pr-5"
                style={{ animationDuration: `${Math.max(10, items.length * 5)}s` }}
              >
                {items.concat(items).map((c, idx) => (
                  <CertCard key={`${c.id}-${idx}`} cert={c} />
                ))}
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
      </div>
    </section>
  )
}
