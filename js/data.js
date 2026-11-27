// Edit this file to update the content on every page

// Your basic info
const profile = {
  name: "Luis Madlangbayan",
  firstName: "Luis",
  initials: "LM",
  title: "IT Professional & Web Developer",
  email: "your.email@example.com",
  phone: "",
  location: "Philippines",
  timezone: "Asia/Manila",
  github: "https://github.com/Luis032305",
  linkedin: "https://www.linkedin.com/",
  available: true,
  responseTime: "within 24 hours",
  photo: "photo.jpg", // your photo's file name inside assets/images/profile
  summary: "IT professional with hands-on experience in technical support, networking and web development. I build reliable systems and clean web apps, and I use AI tools like Claude to work faster while keeping quality high."
};

// Skill groups shown on the Home, About and Resume pages (icon: server, code, spark or tools)
const skillGroups = [
  { name: "IT & Systems", icon: "server", items: ["Hardware troubleshooting", "Windows & Linux admin", "Networking (TCP/IP, VLANs)", "Help desk & ticketing", "Cybersecurity basics"] },
  { name: "Web Development", icon: "code", items: ["HTML & CSS", "JavaScript", "PHP & MySQL", "React", "Responsive design"] },
  { name: "AI & Claude", icon: "spark", featured: true, items: ["Claude Code", "Prompt engineering", "AI-assisted debugging", "Claude API", "Docs written with AI"] },
  { name: "Tools & Teamwork", icon: "tools", items: ["Git & GitHub", "Python & PowerShell", "Documentation", "Communication", "Teamwork"] }
];

// Work and education (type is "work" or "education")
const experience = [
  {
    type: "work", date: "2025 – Present", title: "IT Intern / Junior IT Role", org: "Company Name", place: "City",
    points: [
      "Provided first-line technical support for staff hardware, software and network issues.",
      "Set up and maintained workstations, printers and network equipment.",
      "Wrote clear documentation for recurring fixes to speed up future support."
    ]
  },
  {
    type: "work", date: "2024", title: "Freelance Web Developer", org: "Self-employed", place: "Remote",
    points: [
      "Built responsive websites for small clients using HTML, CSS and JavaScript.",
      "Used Claude to review code, debug faster and draft documentation."
    ]
  },
  {
    type: "education", date: "2022 – 2026", title: "BS Information Technology", org: "Your University", place: "City",
    points: [
      "Coursework: programming, networking, databases, systems analysis and design.",
      "Capstone: add your capstone project here."
    ]
  }
];

// Certifications (status is "Earned" or "In progress", image is the file name inside assets/images/certificates)
const certifications = [
  {
    title: "Certification Name", issuer: "Issuer (e.g. Cisco, CompTIA, Google)", date: "2025", status: "Earned",
    credentialId: "ABC-123456", url: "", image: "",
    skills: ["Networking", "Troubleshooting"]
  },
  {
    title: "AI Fluency / Claude Course", issuer: "Anthropic Academy", date: "2025", status: "Earned",
    credentialId: "", url: "", image: "",
    skills: ["Claude", "Prompt engineering"]
  },
  {
    title: "Next Certification", issuer: "Issuer", date: "Expected 2026", status: "In progress",
    credentialId: "", url: "", image: "",
    skills: ["Add the skills it covers"]
  }
];

// Projects (featured ones show on the home page, image is the screenshot's file name inside assets/images/projects)
const projects = [
  {
    title: "Personal Portfolio", category: "Web", year: "2026", featured: true,
    desc: "This website. A multi-page portfolio with light and dark modes, built with plain HTML, CSS and JavaScript, with Claude as an AI pair programmer.",
    tags: ["HTML", "CSS", "JavaScript", "Docker"], image: "portfolio.jpg",
    github: "https://github.com/Luis032305/Portfolio", live: ""
  },
  {
    title: "Inventory Management System", category: "Web", year: "2025", featured: true,
    desc: "Sample project: replace with your own. A web app that tracks stock, suppliers and sales with role-based logins.",
    tags: ["PHP", "MySQL", "Bootstrap"], image: "", github: "", live: ""
  },
  {
    title: "AI Helpdesk Assistant", category: "AI", year: "2025", featured: true,
    desc: "Sample project: replace with your own. A chatbot that answers common IT support questions using the Claude API.",
    tags: ["Claude API", "Python", "Prompt Design"], image: "", github: "", live: ""
  },
  {
    title: "Office Network Setup", category: "IT", year: "2024",
    desc: "Sample project: replace with your own. Planned and configured a small office LAN with VLANs, DHCP and a shared printer.",
    tags: ["Cisco Packet Tracer", "Networking"], image: "", github: "", live: ""
  },
  {
    title: "System Maintenance Scripts", category: "IT", year: "2024",
    desc: "Sample project: replace with your own. Scripts that automate backups, disk cleanup and update checks on Windows PCs.",
    tags: ["PowerShell", "Automation"], image: "", github: "", live: ""
  }
];
