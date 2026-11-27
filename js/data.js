// Edit this file to update the content on every page

// Your basic info
const profile = {
  name: "Luis Madlangbayan",
  initials: "LM",
  title: "Aspiring Software Engineer",
  email: "your.email@example.com",
  phone: "",
  location: "Philippines",
  timezone: "Asia/Manila",
  github: "https://github.com/Luis032305",
  linkedin: "https://www.linkedin.com/",
  available: true,
  responseTime: "within 24 hours",
  photo: "photo.jpg", // your photo's file name inside assets/images/profile
  summary: "Aspiring software engineer with a background in Information Technology. I build web applications and software tools, troubleshoot hardware and networks, and enjoy turning real problems into clean, working code."
};

// Skill groups shown on the Home, About and Resume pages (icon: code, globe, server or tools)
const skillGroups = [
  { name: "Software Development", icon: "code", featured: true, items: ["Java", "Python", "C#", "Object-oriented programming", "Data structures"] },
  { name: "Web Development", icon: "globe", items: ["HTML & CSS", "JavaScript", "PHP & MySQL", "React", "Responsive design"] },
  { name: "IT & Systems", icon: "server", items: ["Hardware troubleshooting", "Windows & Linux", "Networking (TCP/IP)", "Help desk support", "Cybersecurity basics"] },
  { name: "Tools & Teamwork", icon: "tools", items: ["Git & GitHub", "VS Code", "SQL databases", "Communication", "Teamwork"] }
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
      "Worked directly with clients to gather requirements and deliver on time."
    ]
  },
  {
    type: "education", date: "2022 – 2026", title: "BS Information Technology", org: "Your University", place: "City",
    points: [
      "Coursework: programming, data structures, databases, networking, systems analysis and design.",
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
    title: "Programming Certification", issuer: "Issuer", date: "2025", status: "Earned",
    credentialId: "", url: "", image: "",
    skills: ["Python", "Problem solving"]
  },
  {
    title: "Next Certification", issuer: "Issuer", date: "Expected 2026", status: "In progress",
    credentialId: "", url: "", image: "",
    skills: ["Add the skills it covers"]
  }
];

// Projects (category: Software, Web or IT; featured ones show on the home page; image is the screenshot's file name inside assets/images/projects)
const projects = [
  {
    title: "Personal Portfolio", category: "Web", year: "2026", featured: true,
    desc: "This website. A multi-page portfolio with light and dark modes and a mobile layout, built with plain HTML, CSS and JavaScript and deployed with Docker.",
    tags: ["HTML", "CSS", "JavaScript", "Docker"], image: "portfolio.jpg",
    github: "https://github.com/Luis032305/Portfolio", live: ""
  },
  {
    title: "Inventory Management System", category: "Web", year: "2025", featured: true,
    desc: "Sample project: replace with your own. A web app that tracks stock, suppliers and sales with role-based logins.",
    tags: ["PHP", "MySQL", "Bootstrap"], image: "", github: "", live: ""
  },
  {
    title: "Student Grade Tracker", category: "Software", year: "2025", featured: true,
    desc: "Sample project: replace with your own. A desktop program that stores student records, calculates grades and exports reports.",
    tags: ["Java", "OOP", "File handling"], image: "", github: "", live: ""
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
