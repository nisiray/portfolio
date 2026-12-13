export const marks = ["codex","excel","figma","firebase","github","gmail","html","javascript","linkedin","mysql","numpy","pandas","power-bi","python","quarto","r","scikit-learn","sql","tableau","whatsapp"] as const
export type Mark = typeof marks[number]

export const site = {
  "navigation": {
    "skills": "Skills",
    "projects": "Projects",
    "contact": "Contact Me"
  },
  "hero": {
    "greeting": "Hi, I am ",
    "name": "Nisira\nKoswatta",
    "specialization": "Business Analytics & Quantitative Finance Undergraduate",
    "desktop": "I'm a 3rd Year Business Science undergraduate at the University of Moratuwa, specializing in Business Analytics with a minor in Quantitative Finance.\nI'm a curious and quick learner who enjoys taking on new challenges and exploring opportunities beyond academics. Through academic projects, business competitions, independent initiatives, and leadership roles, I've developed a strong interest in analytics, finance, and solving real-world business problems.\nI believe in continuous learning and improvement, and I'm always looking for opportunities to challenge myself, apply my knowledge, and gain new experiences.",
    "mobile": "I'm a third-year Business Science undergraduate at the University of Moratuwa, specializing in Business Analytics with a minor in Quantitative Finance.\nA curious and quick learner, I enjoy taking on new challenges, exploring opportunities beyond academics, and applying my knowledge to real-world business problems. I'm always looking for ways to learn, grow, and gain new experiences.",
    "view": "View projects",
    "download": "Download CV"
  },
  "skills": {
    "title": "Skills & Expertise",
    "subtitle": "Combining analytics, finance and technology to solve business problems.",
    "groups": [
      {
        "title": "Programming & Databases",
        "logos": [
          "python",
          "r",
          "mysql",
          "sql"
        ]
      },
      {
        "title": "Business Intelligence & Visualization",
        "logos": [
          "power-bi",
          "tableau",
          "excel",
          "quarto"
        ]
      },
      {
        "title": "Data Science & Statistical Analysis",
        "logos": [
          "scikit-learn",
          "pandas",
          "numpy"
        ]
      },
      {
        "title": "Finance & Investment Analysis",
        "items": [
          "Financial analysis",
          "Portfolio analysis",
          "Ratio analysis",
          "Investment fundamentals"
        ]
      },
      {
        "title": "Development & Productivity",
        "logos": [
          "github",
          "firebase",
          "figma",
          "codex"
        ]
      },
      {
        "title": "Professional & Interpersonal Skills",
        "items": [
          "Leadership",
          "Project management",
          "Communication",
          "Team collaboration",
          "Critical thinking",
          "Problem-solving"
        ]
      }
    ]
  },
  "projects": {
    "title": "Projects and case studies",
    "subtitle": "Independent work and university projects in analytics, finance and software."
  },
  "contact": {
    "title": "Let’s Connect",
    "intro": "I'm currently seeking opportunities to apply my quantitative and analytical skills, gain practical experience, and grow professionally.",
    "person": "Your Name",
    "email": "Your Email",
    "message": "Your Message",
    "send": "Send Message",
    "formDisclosure": "Your name, email and message are processed by Formspree to deliver your enquiry. Please do not include sensitive information."
  },
  "copyright": "© 2026 Nisira Koswatta | All rights reserved",
  "notices": {
    "projectUnavailable": {
      "title": "Project details unavailable",
      "body": "Reload the page and try opening the project again.",
      "dismiss": "OK"
    },
    "repository": {
      "title": "Will be added soon",
      "body": "The GitHub repository will be available soon.",
      "dismiss": "OK"
    },
    "formPrototype": {
      "title": "Contact form",
      "body": "Message submission will be available on the live website.",
      "dismiss": "OK"
    }
  }
} as const

export const skillLabels = {
  python: 'Python', r: 'R', mysql: 'MySQL', sql: 'SQL',
  'power-bi': 'Power BI', tableau: 'Tableau', excel: 'Excel', quarto: 'Quarto',
  'scikit-learn': 'scikit-learn', pandas: 'Pandas', numpy: 'NumPy',
  github: 'GitHub', firebase: 'Firebase', figma: 'Figma', codex: 'Codex'
} satisfies Partial<Record<Mark, string>>
