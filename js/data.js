// Edit this file to update the content on every page

// Your basic info
const profile = {
  name: "Luis Adrian C. Madlangbayan",
  fullName: "Luis Adrian C. Madlangbayan",
  initials: "LM",
  title: "Aspiring Software Engineer",
  email: "luismadlangbayan23@gmail.com",
  phone: "(+63) 961 435 9960", // shown in the contact section and on the resume; leave "" to hide it
  location: "Cavite, Philippines",
  timezone: "Asia/Manila",
  github: "https://github.com/Luis032305",
  linkedin: "https://www.linkedin.com/in/luis-adrian-madlangbayan-7ab5a42b2/",
  available: true,
  photo: "luisformal.jpg", // your photo's file name inside assets/images/profile
  summary: "Aspiring software engineer studying BS Information Technology at San Sebastian College Recoletos de Cavite. I have led development on group projects in Java, C#, Python and C, and I've completed Cisco and Saylor Academy courses in networking, operating systems, data structures and software engineering."
};

// Resume page content, matching assets/resume.pdf (education comes from the experience list below)
const resume = {
  summary: "Aspiring software engineer and fourth-year BS Information Technology student who builds full-stack mobile and web applications with Flutter, PHP Laravel, JavaScript, and Supabase. Co-developing Kasavia, a heritage mobile app and web platform covering 4 Cavite municipalities, built for 4 LGU tourism offices as clients and reviewed by the NHCP, seeking a software engineering internship where I can build working, well-structured features from day one.",
  expertise: ["Mobile App Development", "Database Design", "Role-Based Access Control", "Full-Stack Web Development", "System Architecture", "Agile Development", "REST API Development", "UI/UX Design", "Requirements Gathering"],
  projects: [
    {
      title: "Kasavia – Heritage Mobile App & Website (Capstone Project)",
      points: [
        "Co-developing a Flutter mobile app and Laravel web admin that showcase the history and heritage of Cavite City, Kawit, Noveleta, and Rosario through an interactive map, timeline, gallery, and two heritage games with badges and a leaderboard.",
        "Designed the three-layer system architecture (Flutter app, Laravel REST API, Supabase database) and the role-based web admin that lets the Super Admin and each LGU tourism office manage their own content."
      ]
    }
  ],
  hardSkills: ["Flutter & Dart", "PHP & Laravel", "JavaScript", "HTML & CSS", "Python", "Java", "C & C#", "MySQL & Supabase", "Figma (UI design)", "System architecture design"],
  softSkills: ["Team collaboration", "Client communication", "Adaptability", "Problem-solving", "Attention to detail"]
};

// Skill groups shown on the Home, About and Resume pages (icon: code, globe, server or tools)
const skillGroups = [
  { name: "Programming", icon: "code", featured: true, items: ["Flutter & Dart", "PHP & Laravel", "Java", "C#", "Python", "C", "C++", "Object-oriented programming", "Data structures"] },
  { name: "Web & Databases", icon: "globe", items: ["HTML & CSS", "JavaScript", "REST APIs", "Supabase", "SQL Server (SSMS)", "MySQL", "Responsive design"] },
  { name: "IT & Systems", icon: "server", items: ["Networking basics (CCNA ITN)", "Windows & Linux", "Operating systems", "Cybersecurity basics", "Linux command line"] },
  { name: "Tools & Teamwork", icon: "tools", items: ["Git & GitHub", "VS Code", "Figma (UI design)", "MS Office (Excel, Word, PowerPoint)", "Leadership & team coordination", "Presentations & public speaking"] }
];

// Work and education (type is "work" or "education"); the Work section only shows once you add a "work" entry
const experience = [
  {
    type: "education", date: "2023 – Present", title: "BS Information Technology – 4th Year", org: "San Sebastian College Recoletos de Cavite", place: "Cavite City",
    points: [
      "Coursework in programming, data structures, databases, networking, operating systems and information security.",
      "Main developer on group systems for school and small-business scenarios in Java, C#, Python and C."
    ]
  },
  {
    type: "education", date: "2017 – 2023", title: "Junior and Senior High School (Grades 7–12)", org: "Rosario Institute", place: "Rosario, Cavite",
    points: ["Senior High Strand: TVL – Information and Communications Technology (ICT).", "Graduated with honors."]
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

// Projects, newest first; years are rough estimates (languages are the programming languages used, tags are tools and topics; category: Software, Web or Mobile, or a list like ["Web", "Mobile"]; featured ones show on the home page; image is the screenshot's file name inside assets/images/projects)
const projects = [
  {
    title: "Kasavia", category: ["Web", "Mobile"], year: "2026",
    desc: "A mobile app and web admin for the history and heritage of the First District of Cavite: Cavite City, Kawit, Noveleta and Rosario. It has a heritage map, a timeline, a gallery, word and picture puzzle games, badges and a leaderboard. Built for 4 LGU tourism offices as clients and reviewed by the NHCP. Group capstone project where I designed the system architecture, built the Laravel backend and role-based web admin, and worked on the Flutter mobile app.",
    languages: ["PHP", "Dart", "JavaScript", "HTML", "CSS", "SQL"], tags: ["Laravel", "Flutter", "Supabase (PostgreSQL)", "REST API"], image: "kasavia.jpg", github: "", live: ""
  },
  {
    title: "Personal Portfolio", category: "Web", year: "2026", featured: true,
    desc: "This website. A multi-page portfolio with light and dark modes, a mobile layout and a certificate gallery, built with plain HTML, CSS and JavaScript and deployed with Docker.",
    languages: ["HTML", "CSS", "JavaScript"], tags: ["Docker", "Responsive design"], image: "portfolio.jpg",
    github: "https://github.com/Luis032305/Portfolio", live: ""
  },
  {
    title: "Panzer Store System", category: "Software", year: "2025", featured: true,
    desc: "An inventory and sales system for a tank model store, with secure login and account creation. Group project where I was the main developer.",
    languages: ["C#", "SQL"], tags: ["SQL Server (SSMS)"], image: "panzer-store-system.png", github: "", live: ""
  },
  {
    title: "Ashen Cipher", category: "Software", year: "2025",
    desc: "A login system built for Information Security and Assurance 1 that stores credentials using a custom-made cipher for encryption and decryption. Group project where I was the main developer.",
    languages: ["Python", "SQL"], tags: ["Tkinter", "SQL Server (SSMS)", "Cryptography"], image: "ashen-cipher.png", github: "", live: ""
  },
  {
    title: "Comicborne", category: "Software", year: "2024", featured: true,
    desc: "A comics store and management system with user accounts, a credits wallet, a shopping cart, inventory and new-arrival listings. Group project where I was the main developer.",
    languages: ["Java", "SQL"], tags: ["SQL Server (SSMS)"], image: "comicborne.png", github: "", live: ""
  },
  {
    title: "CPU Scheduling Simulator", category: "Software", year: "2024",
    desc: "A console program for Platform Technologies that simulates CPU scheduling algorithms: SJF, LJF, FCFS, Priority, SRTF and LRTF. Group project where I was the main developer.",
    languages: ["C"], tags: ["Algorithms", "Operating systems"], image: "cpu-scheduling-simulator.png", github: "", live: ""
  },
  {
    title: "Toy Military Aircraft Store System", category: "Software", year: "2023",
    desc: "An inventory and sales management system for a toy aircraft store, with browsing, a cart, order tracking and user profiles. Group project where I was the main developer.",
    languages: ["C#", "SQL"], tags: ["MySQL"], image: "toy-military-aircraft-store.png", github: "", live: ""
  },
  {
    title: "Sebastinong Grade Program", category: "Software", year: "2023",
    desc: "A college grades management system with separate admin and student access. Group project where I was the main developer.",
    languages: ["Java", "SQL"], tags: ["MySQL"], image: "sebastinong-grade-program.png", github: "", live: ""
  },
  {
    title: "Academic Grades Project", category: "Software", year: "2022",
    desc: "A console grades management system for Grade 12 that adds, updates, searches and deletes student records and prints report cards.",
    languages: ["Java"], tags: ["Console app"], image: "academic-grades-project.png", github: "", live: ""
  }
];
