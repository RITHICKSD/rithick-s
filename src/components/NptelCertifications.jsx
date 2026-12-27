import { useState } from "react"
import cgImg from '../../certificates/cg.png'
import dtImg from '../../certificates/dt.png'
import iotImg from '../../certificates/iot.png'
import pythonImg from '../../certificates/python.png'
import scImg from '../../certificates/sc.png'

const nptelCerts = [
  { id: 1, title: "Introduction to Cognitive Psychology", company: "NPTEL", file: cgImg },
  { id: 2, title: "Design Thinking", company: "By Swayam", file: dtImg },
  { id: 3, title: "Introduction To Industry 4.0 and Industrial Internet of Things", company: "NPTEL", file: iotImg },
  { id: 4, title: "The Joy of Computing Using Python", company: "NPTEL", file: pythonImg },
  { id: 5, title: "Social Networks", company: "NPTEL", file: scImg },
]

function NCard({ cert }) {
  const imgUrl = cert.file
  return (
    <div className="flex-shrink-0 w-[260px] sm:w-[300px] cursor-pointer group flex flex-col h-[420px]">
      <div className="h-full rounded-2xl border border-black/8 p-0 overflow-hidden relative transition-all duration-400 hover:shadow-2xl hover:scale-[1.01] flex flex-col">
        <div className="w-full h-56 overflow-hidden bg-black/5 relative flex-none">
          <img src={imgUrl} alt={`${cert.title} by ${cert.company}`} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 bg-white" />
        </div>
        <div className="flex-1 p-4 bg-white flex flex-col justify-between">
          <div className="flex flex-col">
            <span className="text-[11px] font-normal tracking-widest uppercase text-black/40">NPTEL Course</span>
            <h3 className="text-md font-medium mt-2 min-h-[48px] leading-tight">{cert.title}</h3>
          </div>
          <div className="pt-2 mt-3 border-t border-black/5 flex items-center justify-center">
            <a href={imgUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="text-sm px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 w-full text-center max-w-[180px]">View Certificate</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function NptelCertifications() {
  const [items] = useState(nptelCerts)

  return (
    <section className="py-12 lg:py-16" id="nptel-certifications" aria-label="NPTEL Certifications">
      <div className="px-0 lg:px-0 mb-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div>
            <span className="text-[10px] font-normal tracking-widest uppercase text-black/40 block mb-2">Specialized Learning</span>
            <h2 className="text-2xl lg:text-3xl font-medium">NPTEL Certifications</h2>
          </div>
          <p className="text-black/40 text-sm max-w-xl font-light">Selected NPTEL course certificates — click to view the certificate.</p>
        </div>
      </div>

      <div className="px-0 lg:px-0">
        <div className="overflow-hidden">
          <div className="relative">
            <div className="marquee" aria-hidden="false">
              <div
                className="marquee__track flex items-stretch gap-5 lg:gap-6 pb-4 pr-5"
                style={{ animationDuration: `${Math.max(12, items.length * 6)}s` }}
              >
                {items.concat(items).map((c, idx) => (
                  <NCard key={`${c.id}-${idx}`} cert={c} />
                ))}
              </div>
            </div>
            <style>{`
              .marquee{overflow:hidden}
              .marquee__track{width:200%;display:flex;align-items:stretch;gap:24px;animation-name:scrollMarquee;animation-timing-function:linear;animation-iteration-count:infinite}
              .marquee__track:hover{animation-play-state:paused}
              .marquee__item{min-width:220px}
              @keyframes scrollMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
            `}</style>
          </div>
        </div>
      </div>
    </section>
  )
}
