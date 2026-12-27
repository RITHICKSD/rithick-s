import SEOHead from "../components/SEOHead"
import Home from "../components/Home"
import Skills from "../components/Skills"
import About from "../components/About"
import Education from "../components/Education"
import InternshipExperience from "../components/InternshipExperience"
import Projects from "../components/Projects"
import Certifications from "../components/Certifications"
import GlobalCertifications from "../components/GlobalCertifications"
import NptelCertifications from "../components/NptelCertifications"
import Contact from "../components/Contact"

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Rithick S || AI & DS || MKCE"
        description="Rithick S portfolio — AI & DS student at MKCE. Explore projects, skills, and technical work."
        keywords="Rithick S, AI & DS, MKCE, portfolio, machine learning, data science, engineering student"
        canonicalPath="/"
        ogType="profile"
      />
      <Home />
      <About />
      <Skills />
      <Education />
      <Projects />
      <InternshipExperience />
      <Certifications />
      <GlobalCertifications />
      <NptelCertifications />
      <Contact />
    </>
  )
}
