import React from "react"
import csaImg from '../../certificates/csa.png'
import cadImg from '../../certificates/cad.png'

const items = [
  {
    id: 'csa',
    badge: 'Administration',
    issuer: 'ServiceNow',
    title: 'ServiceNow Certified System Administrator (CSA)',
    desc: 'Validates systemic skills to manage, configure, customize, and operate the core ServiceNow instance. Ensures competence in schema modification, security structures, service desk rules, and platform updates.',
    keyAreas: [
      'User Management & Security',
      'Schema & CMDB configuration',
      'Workflows & Flow Designer',
      'Service Catalog & Request Flow'
    ],
    img: csaImg,
  },
  {
    id: 'cad',
    badge: 'Development',
    issuer: 'ServiceNow',
    title: 'ServiceNow Certified Application Developer (CAD)',
    desc: 'Validates skills required to build, script, extend, and deploy custom applications. Confirms developer-level fluency in writing business rules, client scripts, custom UI widgets, and connecting APIs.',
    keyAreas: [
      'Client & Server Scripting',
      'REST/SOAP API Integrations',
      'Application Scoping & Security',
      'Flow Designer automation'
    ],
    img: cadImg,
  },
]

function Tag({ children }) {
  return (
    <span className="text-[11px] font-normal tracking-widest uppercase text-black/40 block">{children}</span>
  )
}

function Card({ it }) {
  return (
    <article className="w-full max-w-[540px] mx-auto bg-white rounded-2xl border border-black/8 overflow-hidden">
      <div className="p-6">
        <div className="w-full h-56 bg-white rounded-lg flex items-center justify-center mb-6">
          <img src={it.img} alt={`${it.title} preview`} className="w-[96%] max-h-[92%] object-contain rounded-md bg-white border border-black/5" />
        </div>

        <div className="flex items-start justify-between mb-4">
          <div className="inline-block">
            <Tag>{it.badge}</Tag>
          </div>
          <div className="text-sm text-black/60">Issuer: {it.issuer}</div>
        </div>

        <h3 className="text-2xl font-semibold text-black mb-3">{it.title}</h3>
        <p className="text-black/60 leading-relaxed mb-6">{it.desc}</p>

        <div className="mt-4 border-t border-black/6 pt-4 flex items-center justify-center">
          <a href={it.img} target="_blank" rel="noopener noreferrer" className="text-sm px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 w-full text-center max-w-[220px]">View Certificate</a>
        </div>
      </div>
    </article>
  )
}

export default function GlobalCertifications() {
  return (
    <section className="py-12 lg:py-16" id="global-certifications" aria-label="Global Certifications">
      <div className="px-4 lg:px-0 mb-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] font-normal tracking-widest uppercase text-black/40 block mb-2">Global Credentials</span>
          <h2 className="text-2xl lg:text-3xl font-medium text-black">Global Certifications</h2>
          <p className="text-black/60 text-sm max-w-2xl mt-2">Recognized vendor certifications that highlight platform and developer proficiency.</p>
        </div>
      </div>

      <div className="px-4 lg:px-0">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map(it => (
            <Card key={it.id} it={it} />
          ))}
        </div>
      </div>
    </section>
  )
}
