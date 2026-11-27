// Edit this file to update the content on every page

// Your basic info
const profile = {
  name: "Luis Madlangbayan",
  initials: "LM",
  title: "IT Professional & Web Developer",
  email: "your.email@example.com",
  phone: "",
  location: "Philippines",
  github: "https://github.com/Luis032305",
  linkedin: "https://www.linkedin.com/",
  available: true,
  photo: "photo.jpg", // your photo's file name inside assets/images/profile
  summary: "IT professional with hands-on experience in technical support, networking and web development. I build reliable systems and clean web apps, and I use AI tools like Claude to work faster while keeping quality high."
};

// Job titles shown in the home page typing animation
const roles = ["IT Professional", "Web Developer", "Systems Troubleshooter", "AI-Assisted Builder"];

// Skill groups shown on the About and Resume pages (level is 0 to 100)
const skillGroups = [
  {
    name: "Web Development", icon: "code",
    items: [["HTML & CSS", 85], ["JavaScript", 75], ["PHP / MySQL", 65], ["React", 60]]
  },
  {
    name: "IT & Systems", icon: "server",
    items: [["Hardware & Troubleshooting", 85], ["Networking (TCP/IP, LAN)", 75], ["Windows & Linux Admin", 70], ["Cybersecurity Basics", 60]]
  },
  {
    name: "AI & Claude Skills", icon: "spark", featured: true,
    items: [["Prompt Engineering", 90], ["Claude Code (AI pair programming)", 85], ["AI-Assisted Debugging & Docs", 75], ["Claude API Integration", 65]]
  },
  {
    name: "Tools & Soft Skills", icon: "tools",
    items: [["Git & GitHub", 80], ["Python Scripting", 70], ["Communication", 90], ["Teamwork & Adaptability", 90]]
  }
];

// Tools shown in the scrolling strip
const tools = ["HTML", "CSS", "JavaScript", "React", "PHP", "MySQL", "Python", "Git", "Linux", "Windows Server", "Cisco Packet Tracer", "Claude", "Claude Code", "VS Code", "Figma"];

// Work, education and certifications (type is "work", "education" or "cert")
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
  },
  { type: "cert", date: "2025", title: "Certification Name", org: "Issuer (e.g. Cisco, CompTIA, Google)", points: [] },
  { type: "cert", date: "2025", title: "AI Fluency / Claude Course", org: "Anthropic Academy", points: [] }
];

// Projects (featured ones show on the home page, image is the screenshot's file name inside assets/images/projects)
const projects = [
  {
    title: "Personal Portfolio", category: "Web", featured: true,
    desc: "This website. A multi-page, animated portfolio built with plain HTML, CSS and JavaScript, with Claude as an AI pair programmer.",
    tags: ["HTML", "CSS", "JavaScript"], image: "portfolio.jpg",
    github: "https://github.com/Luis032305/Portfolio", live: ""
  },
  {
    title: "Inventory Management System", category: "Web", featured: true,
    desc: "Sample project: replace with your own. A web app that tracks stock, suppliers and sales with role-based logins.",
    tags: ["PHP", "MySQL", "Bootstrap"], image: "", github: "", live: ""
  },
  {
    title: "AI Helpdesk Assistant", category: "AI", featured: true,
    desc: "Sample project: replace with your own. A chatbot that answers common IT support questions using the Claude API.",
    tags: ["Claude API", "Python", "Prompt Design"], image: "", github: "", live: ""
  },
  {
    title: "Office Network Setup", category: "IT",
    desc: "Sample project: replace with your own. Planned and configured a small office LAN with VLANs, DHCP and a shared printer.",
    tags: ["Cisco Packet Tracer", "Networking"], image: "", github: "", live: ""
  },
  {
    title: "System Maintenance Scripts", category: "IT",
    desc: "Sample project: replace with your own. Scripts that automate backups, disk cleanup and update checks on Windows PCs.",
    tags: ["PowerShell", "Automation"], image: "", github: "", live: ""
  }
];
