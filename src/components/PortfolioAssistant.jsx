import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FaPaperPlane, FaTimes } from "react-icons/fa"
import chatbotVideo from "../../certificates/Chatbot.mp4"

const profileFacts = [
  {
    keywords: ["who are you", "about", "yourself", "name", "profile", "rithick", "introduce"],
    answer:
      "I'm Rithick S, a B.Tech Artificial Intelligence and Data Science student at M. Kumarasamy College of Engineering (MKCE), Karur. I'm interested in data analytics, software testing, and web development.",
  },
  {
    keywords: ["education", "degree", "college", "university", "cgpa", "study", "studying", "b.tech", "btech", "mkce", "school", "academic", "karur"],
    answer:
      "I'm pursuing a B.Tech in Artificial Intelligence and Data Science at MKCE in Karur, with a current CGPA of 7.9. My Higher Secondary Biology-Mathematics result was 81.5%, and my SSLC result was 90%.",
  },
  {
    keywords: ["experience", "internship", "work", "job", "role", "algolyf", "kaashiv", "zerame", "associate", "company", "web api", "asp.net web api", "backend", "back end", "frontend", "front end"],
    answer:
      "I'm currently a Junior Software Development Associate at Algolyf, working with .NET (ASP.NET Web API), PostgreSQL, and React. Previously, I was a Data Science Intern at Kaashiv Info-Tech (December 2024) and a Web Development Intern at Zerame Info-Tech (July 2025).",
  },
  {
    keywords: ["skill", "skills", "technology", "technologies", "tech stack", "programming", "language", "framework", "tool", "tools", "python", "java", "javascript", "react", "postgresql", "selenium", "tailwind", "bootstrap", ".net", "asp.net", "web api", "frontend", "front end", "backend", "back end"],
    answer:
      "Programming and web skills include Java, Python, JavaScript, SQL, HTML, CSS, Tailwind CSS, Bootstrap, React, and PostgreSQL. Tools include .NET, Selenium, TestNG, TensorFlow, Pandas, NumPy, Power BI, Git/GitHub, Apache Spark, IBM SPSS, and IBM Cognos.",
  },
  {
    keywords: ["project", "projects", "solar", "crime", "inspire", "powerhouse", "prescription"],
    answer:
      "Featured projects include Solar Digital Twin for predictive maintenance, Crime Rate Prediction using Apache Spark, Inspire Me Mobile App, Powerhouse (an electricity visualization system), and Prescription Analysis.",
  },
  {
    keywords: ["certification", "certifications", "certificate", "certificates", "certs", "nptel", "swayam", "servicenow", "tcs", "infosys", "accenture"],
    answer:
      "Certificates listed on the portfolio include NPTEL courses in Introduction to Cognitive Psychology, Introduction to Industry 4.0 and Industrial Internet of Things, The Joy of Computing Using Python, and Social Networks; Design Thinking through Swayam; ServiceNow Certified System Administrator (CSA) and Application Developer (CAD); TCS MasterCraft DataPlus Overview; Infosys Ethical AI; Google Add Apps; Software Testing; and Accenture Digital Skills: Web Analytics.",
  },
  {
    keywords: ["contact", "email", "phone", "mobile", "linkedin", "github", "reach", "call", "number"],
    answer:
      "You can reach Rithick at saravananrithik2006@gmail.com or +91 8124984118. LinkedIn: linkedin.com/in/rithick-s-389441290. GitHub: github.com/RITHICKSD.",
  },
  {
    keywords: ["resume", "cv", "hire", "hiring", "available", "availability", "opportunity", "opportunities"],
    answer:
      "Rithick is looking for opportunities to learn from experienced professionals and contribute to real-world projects. The resume is available from the Resume button in the navigation.",
  },
]

const knownSkills = [
  { terms: ["asp.net web api", "asp.net", ".net", "dotnet"], name: ".NET (ASP.NET Web API)", context: "It is part of the current Algolyf technology stack." },
  { terms: ["postgresql", "postgres"], name: "PostgreSQL", context: "It is part of the current Algolyf technology stack." },
  { terms: ["javascript"], name: "JavaScript" },
  { terms: ["tailwind css", "tailwind"], name: "Tailwind CSS" },
  { terms: ["bootstrap"], name: "Bootstrap" },
  { terms: ["react"], name: "React", context: "It is also part of the current Algolyf technology stack." },
  { terms: ["mysql"], name: "MySQL", context: "It is listed in the Zerame Info-Tech web development stack." },
  { terms: ["jupyter notebook", "jupyter"], name: "Jupyter Notebook", context: "It is listed in the Kaashiv Info-Tech internship stack." },
  { terms: ["node.js", "nodejs"], name: "Node.js" },
  { terms: ["python"], name: "Python" },
  { terms: ["java"], name: "Java" },
  { terms: ["selenium"], name: "Selenium" },
  { terms: ["testng"], name: "TestNG" },
  { terms: ["tensorflow"], name: "TensorFlow" },
  { terms: ["pandas"], name: "Pandas" },
  { terms: ["numpy"], name: "NumPy" },
  { terms: ["power bi"], name: "Power BI" },
  { terms: ["apache spark", "spark"], name: "Apache Spark" },
  { terms: ["ibm spss", "spss"], name: "IBM SPSS" },
  { terms: ["ibm cognos", "cognos"], name: "IBM Cognos" },
  { terms: ["figma"], name: "Figma" },
  { terms: ["vanilla css"], name: "Vanilla CSS" },
  { terms: ["html"], name: "HTML" },
  { terms: ["css"], name: "CSS" },
  { terms: ["sql"], name: "SQL" },
  { terms: ["git"], name: "Git" },
]

const questionContextTerms = [
  "project", "projects", "built", "app", "application", "internship", "experience",
  "role", "company", "algolyf", "kaashiv", "zerame", "education", "degree", "college",
  "university", "cgpa", "contact", "email", "phone", "mobile", "linkedin", "github",
  "resume", "cv",
]

const quickQuestions = ["Current role", "Education & CGPA", "Skills", "Projects", "Contact"]

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9+#.]+/g, " ").replace(/\s+/g, " ").trim()
}

function getAnswer(question) {
  const normalizedQuestion = normalize(question)

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(normalizedQuestion)) {
    return "Hi! Ask me about Rithick's education, skills, projects, experience, or contact details."
  }

  if (/^(thanks|thank you)\b/.test(normalizedQuestion)) {
    return "You're welcome! Let me know if you'd like to know anything else about Rithick."
  }

  const certificateFact = profileFacts.find((fact) => fact.keywords.includes("nptel"))
  const asksAboutCertificates = ["certificate", "certification", "certs", "nptel", "swayam"].some((term) =>
    normalizedQuestion.includes(term)
  )
  const normalizedWords = normalizedQuestion.split(" ")
  const matchedSkill = knownSkills.find((skill) =>
    skill.terms.some((term) => {
      const normalizedTerm = normalize(term)
      return normalizedTerm.includes(" ")
        ? normalizedQuestion.includes(normalizedTerm)
        : normalizedWords.includes(normalizedTerm)
    })
  )
  const asksAboutAnotherTopic = questionContextTerms.some((term) =>
    normalizedWords.includes(term)
  )

  if (asksAboutCertificates) {
    const answers = [certificateFact?.answer]
    if (matchedSkill) {
      answers.push(`Yes, Rithick is skilled in ${matchedSkill.name}.${matchedSkill.context ? ` ${matchedSkill.context}` : ""}`)
    }
    return answers.filter(Boolean).join("\n\n")
  }

  if (matchedSkill && !asksAboutAnotherTopic) {
    return `Yes, Rithick is skilled in ${matchedSkill.name}.${matchedSkill.context ? ` ${matchedSkill.context}` : ""}`
  }

  const matches = profileFacts
    .map((fact) => {
      const score = fact.keywords.reduce((total, keyword) => {
        const normalizedKeyword = normalize(keyword)
        return normalizedQuestion.includes(normalizedKeyword)
          ? total + (normalizedKeyword.includes(" ") ? 2 : 1)
          : total
      }, 0)

      return { ...fact, score }
    })
    .filter((fact) => fact.score > 0)
    .sort((first, second) => second.score - first.score)

  if (matches.length === 0) {
    return "I don't have that detail in the portfolio. I can help with education, skills, experience, projects, certifications, resume, and contact details."
  }

  const bestScore = matches[0].score
  return matches
    .filter((fact, index) => index === 0 || (index < 3 && fact.score >= bestScore * 0.6))
    .map((fact) => fact.answer)
    .join("\n\n")
}

export default function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState("")
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: "assistant",
      text: "Hi! I'm Rithick's portfolio assistant. Ask me about his education, skills, projects, or experience.",
    },
  ])
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)
  const messageIdRef = useRef(1)

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  const sendQuestion = (value) => {
    const text = value.trim()
    if (!text) return

    const userMessageId = messageIdRef.current++
    const assistantMessageId = messageIdRef.current++

    setMessages((current) => [
      ...current,
      { id: userMessageId, role: "user", text },
      { id: assistantMessageId, role: "assistant", text: getAnswer(text) },
    ])
    setQuestion("")
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendQuestion(question)
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="fixed bottom-5 right-5 z-[80] flex h-40 w-48 flex-col items-center justify-center gap-1 border-0 bg-transparent p-0 shadow-none mix-blend-multiply"
        animate={{ y: [0, -8, 0] }}
        transition={{ y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
      >
        <video
          src={chatbotVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="h-[104px] w-[104px] shrink-0 scale-125 object-contain"
        />
        <span className="relative z-10 w-full px-1 text-center text-xs font-medium leading-4 text-black">
          Ask About Rithick
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-labelledby="portfolio-assistant-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-[5.25rem] right-4 z-[80] flex h-[32rem] max-h-[calc(100dvh-7rem)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.2)]"
          >
            <header className="flex items-center gap-3 bg-black px-4 py-4 text-white">
              <video
                src={chatbotVideo}
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <h2 id="portfolio-assistant-title" className="truncate text-sm font-semibold">
                  Portfolio Assistant
                </h2>
                <p className="mt-0.5 text-[11px] text-white/60">Ask about Rithick</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaTimes size={14} />
              </button>
            </header>

            <div
              className="flex-1 space-y-3 overflow-y-auto bg-[#fafafa] p-4"
              role="log"
              aria-live="polite"
              aria-relevant="additions text"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      message.role === "user"
                        ? "rounded-br-md bg-black text-white"
                        : "rounded-bl-md border border-black/[0.06] bg-white text-black/75 shadow-sm"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {quickQuestions.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendQuestion(prompt)}
                      className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11px] text-black/60 transition-colors hover:border-black/30 hover:text-black"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="border-t border-black/10 bg-white p-3">
              <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-[#fafafa] p-1.5 pl-3 focus-within:border-black/30">
                <input
                  ref={inputRef}
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Ask a question..."
                  aria-label="Ask a question about Rithick"
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-black outline-none placeholder:text-black/35"
                />
                <button
                  type="submit"
                  disabled={!question.trim()}
                  aria-label="Send question"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <FaPaperPlane size={13} />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-black/35">
                Local portfolio guide. Messages stay in your browser.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  )
}
