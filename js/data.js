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
  photo: "luisformal.jpg", // your photo's file name inside assets/images/profile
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
    type: "education", date: "2022 – 2026", title: "BS Information Technology", org: "San Sebastian College Recoletos de Cavite", place: "Cavite City",
    points: [
      "Coursework: programming, data structures, databases, networking, systems analysis and design.",
      "Capstone: add your capstone project here."
    ]
  }
];

// Certifications (group is Cisco, Saylor Academy or Seminars; file is the certificate's file name inside assets/images/certificates; featured ones show on the home page)
// Each certificate needs a preview: previews/<same name>.thumb.jpg and .full.jpg
const certifications = [
  {title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", group: "Cisco", date: "Jan 2025", status: "Completed", credentialId: "", file: "Cisco CCNA Introduction to Networks Certificate.pdf", skills: ["Networking","IP addressing","Switching & routing"], featured: true},
  {title: "Python Essentials 2", issuer: "Cisco Networking Academy", group: "Cisco", date: "Apr 2025", status: "Completed", credentialId: "", file: "Cisco Python Essentials 2 Certificate.pdf", skills: ["Python","OOP","Modules & packages"], featured: true},
  {title: "Python Essentials 1", issuer: "Cisco Networking Academy", group: "Cisco", date: "Apr 2025", status: "Completed", credentialId: "", file: "Cisco Python Essentials 1 Certificate.pdf", skills: ["Python","Programming basics"]},
  {title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", group: "Cisco", date: "Nov 2025", status: "Completed", credentialId: "", file: "Cisco Introduction to Cybersecurity Certificate.pdf", skills: ["Cybersecurity","Network security"]},
  {title: "Linux Unhatched (with NDG)", issuer: "Cisco Networking Academy", group: "Cisco", date: "Nov 2024", status: "Completed", credentialId: "", file: "Cisco NDG - Linux Unhatched Certificate.pdf", skills: ["Linux","Command line"]},
  {title: "Operating Systems Basics", issuer: "Cisco Networking Academy", group: "Cisco", date: "Nov 2024", status: "Completed", credentialId: "", file: "Cisco Operating Systems Basic Certificate.pdf", skills: ["Windows","Linux","Mobile OS"]},
  {title: "CS302: Software Engineering", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2024", status: "Completed", credentialId: "8437421314LM", file: "Saylor CS302 Software Engineering Certificate.pdf", skills: ["Software development lifecycle","Requirements","Testing"], featured: true},
  {title: "CS201: Elementary Data Structures", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2024", status: "Completed", credentialId: "6760119032LM", file: "Saylor CS201 Elementary Data Structures Certificate.pdf", skills: ["Data structures","Algorithms"]},
  {title: "CS107: C++ Programming", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2024", status: "Completed", credentialId: "6686083890LM", file: "Saylor CS107 C++ Programming Certificate.pdf", skills: ["C++"]},
  {title: "PRDV410: Introduction to Java and Object-Oriented Programming", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2023", status: "Completed", credentialId: "7970646766LM", file: "Saylor PRDV410 Introduction to Java and Object-Oriented Certificate.pdf", skills: ["Java","OOP"]},
  {title: "CS105: Introduction to Python", issuer: "Saylor Academy", group: "Saylor Academy", date: "Nov 2023", status: "Completed", credentialId: "6104914511LM", file: "Saylor CS105 Introduction to Python Certificate.pdf", skills: ["Python"]},
  {title: "CS101: Introduction to Computer Science I", issuer: "Saylor Academy", group: "Saylor Academy", date: "Apr 2024", status: "Completed", credentialId: "9283310185LM", file: "Saylor CS101 Introduction to Computer Science I Certificate.pdf", skills: ["Computer science","Programming"]},
  {title: "CS102: Introduction to Computer Science II", issuer: "Saylor Academy", group: "Saylor Academy", date: "Apr 2024", status: "Completed", credentialId: "2186315598LM", file: "Saylor CS102 Introduction to Computer Science II Certificate.pdf", skills: ["OOP","Programming"]},
  {title: "CS202: Discrete Structures", issuer: "Saylor Academy", group: "Saylor Academy", date: "Oct 2025", status: "Completed", credentialId: "3875343630LM", file: "Saylor CS202 Discrete Structures Certificate (2).pdf", skills: ["Discrete math","Logic"]},
  {title: "CS401: Operating Systems", issuer: "Saylor Academy", group: "Saylor Academy", date: "Nov 2024", status: "Completed", credentialId: "5144299552LM", file: "Saylor CS401 Operating Systems Certificate.pdf", skills: ["Operating systems","Processes & memory"]},
  {title: "CS406: Information Security", issuer: "Saylor Academy", group: "Saylor Academy", date: "Nov 2025", status: "Completed", credentialId: "9314218609LM", file: "Saylor CS406 - Information Security Certificate.pdf", skills: ["Information security","Cryptography"]},
  {title: "PHIL102: Introduction to Critical Thinking and Logic", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2025", status: "Completed", credentialId: "4069986414LM", file: "Saylor PHIL102 Introduction to Critical Thinking and Logic Certificate.pdf", skills: ["Critical thinking","Logic"]},
  {title: "BUS200: Business Ethics", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2025", status: "Completed", credentialId: "1244029289LM", file: "Saylor BUS200 Business Ethics Certificate.pdf", skills: ["Ethics"]},
  {title: "PRDV104: Professional Etiquette", issuer: "Saylor Academy", group: "Saylor Academy", date: "Aug 2025", status: "Completed", credentialId: "3221393590LM", file: "Saylor PRDV104 Professional Etiquette Certificate.pdf", skills: ["Professionalism","Communication"]},
  {title: "PRDV223: Organizational Culture, Diversity, and Ethics", issuer: "Saylor Academy", group: "Saylor Academy", date: "Sep 2025", status: "Completed", credentialId: "2163917976LM", file: "Saylor PRDV223 Organizational Culture, Diversity, and Ethics Certificate.pdf", skills: ["Workplace culture","Ethics"]},
  {title: "Python Game Development using PyGame", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - Python Game Development using PyGame Certificate.jpg", skills: []},
  {title: "Software and Hardware Interface for Games", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - Software and Hardware Interface for Games Certificate.jpg", skills: []},
  {title: "Data Science and AI using Apache Superset", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - Data Science and AI using Apache Superset Certificate.jpg", skills: []},
  {title: "Overview and Opportunities in the Philippine Game Development Industry", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - Opportunities in the Philippine Game Development Industry Certificate.jpg", skills: []},
  {title: "AR and VR in Gaming", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - AR and VR in Gaming Certificate.jpg", skills: []},
  {title: "Introduction to the Internship Platform", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - Introduction to the Internship Platform Certificate.jpg", skills: []},
  {title: "Empowering Your Studies: Copilot's Role in Modern Windows and Microsoft 365", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2025", group: "Seminars", date: "Feb 2025", status: "Attended", credentialId: "", file: "Seminar 2025 - Copilot in Modern Windows and Microsoft 365 Certificate.jpg", skills: []},
  {title: "GUI Development with HID Control using PyGame", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "May 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - GUI Development with HID Control using PyGame Certificate.pdf", skills: []},
  {title: "SMS and Machine-to-Machine Integration (GSM Modems)", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "May 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - SMS and Machine-to-Machine Integration (GSM Modems) Certificate.pdf", skills: []},
  {title: "Data Analytics and Visualization with Apache Superset", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "May 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - Data Analytics and Visualization with Apache Superset Certificate.pdf", skills: []},
  {title: "DevOps", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "Apr 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - DevOps Certificate.pdf", skills: []},
  {title: "Data Architecture", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "Apr 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - Data Architecture Certificate.pdf", skills: []},
  {title: "ITpreneurship: Ideas to Startup and Challenges", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "Apr 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - ITpreneurship, Ideas to Startup and Challenges Certificate.pdf", skills: []},
  {title: "ServiceNow and BizDevOps", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "Apr 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - ServiceNow and BizDevOps Certificate.pdf", skills: []},
  {title: "Server Virtualization and Disaster Recovery", issuer: "San Sebastian College Recoletos de Cavite, IT Days 2024", group: "Seminars", date: "Apr 2024", status: "Attended", credentialId: "", file: "Seminar 2024 - Server Virtualization and Disaster Recovery Certificate.pdf", skills: []}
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
