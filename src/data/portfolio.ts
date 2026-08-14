export const personalInfo = {
  name: "SAI SHANG HLANG",
  role: "Software Engineering Student & Full Stack Developer",
  shortIntro: "Motivated Software Engineering student with full stack development skills, combining strong backend experience in JavaScript, Node.js, and Java with beginner experience in React and React Native. Passionate about building reliable, efficient, and user-centered applications.",
  email: "saishanghlang@gmail.com",
  github: "https://github.com/Leng201202",
  linkedin: "https://www.linkedin.com/in/sai-shang-hlang-2b37512a1/", // Add your LinkedIn URL if available
  resumeUrl: "https://www.canva.com/design/DAGyXh9F2iM/gYZ5T3FC9pOeUT-_BhqZoA/view?utm_content=DAGyXh9F2iM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h25016b0f67"
};

export const aboutMe = {
  title: "About Me",
  paragraphs: [
    "I am a Software Engineering student at Mae Fha Luang University, majoring in Application Development. I have experience in building RESTful APIs, scalable backend services, and creating user interfaces integrated with backend systems.",
    "Proficient in Java, Node.js, and JavaScript, with beginner experience in React and React Native. I am passionate about performance, maintainability, and user-centered design.",
    "Familiar with modern development practices, CI/CD processes, and agile workflows. Eager to grow as a full stack developer through real-world project experience."
  ]
};

export const skills = {
  backend: ["Java","JavaScript","TypeScript", "Spring Framework", "Node.js", "NestJS", "Express.js"],
  frontend: ["React", "React Native"],
  database: ["PostgreSQL", "MongoDB"],
  tools: ["Git", "GitHub", "CI/CD","Docker"]
};

export const projects = [
  {
    title: "Chatky",
    description: "A real-time chat website built as a personal project, using React and Express.js with Socket.io for instant messaging.",
    techStack: ["React", "Express.js", "Socket.io"],
    githubUrl: "https://github.com/Leng201202/Chat.git", // Add GitHub link if available
    demoUrl: "https://chatky.onrender.com/",
    category: "Full Stack",
  },
  {
    title: "Fortune Tarot App",
    description: "A mobile app project for tarot readings, built with React Native and Firebase.",
    techStack: ["React Native", "Firebase"],
    githubUrl: "https://github.com/Napus-BackendDev/fortune-Mobile.git", // Add GitHub link if available
    demoUrl: "https://shorturl.at/m514t",
    category: "Mobile App",
  },
  {
    title: "PLSP Backend API",
    description: "Backend API for the PLSP (Perceptual Learning Style Preference Questionnaire) system — a NestJS application that manages questionnaires, anonymous guest submissions, result calculation, reporting exports, and audit logging.",
    techStack: ["TypeScript", "Nest JS"],
    githubUrl: "https://github.com/Leng201202/plsp-backend-project.git", // Add GitHub link if available
    demoUrl: "http://localhost:8080/api-doc",
    category: "Backend",
  }
  ,
  {
    title: "Banking App (FlyPay - Corporate Project)",
    description: "A corporate banking application developed as part of the FlyPay project. Implemented the user-service for the backend, focusing on secure and scalable user management. Ongoing project.",
    techStack: ["Java 17", "JDBC", "gRPC"],
    githubUrl: "https://github.com/fly-pay/user-banking-app-backend.git",
    demoUrl: "",
    category: "Backend",
    duration: "Oct 2025 - Present"
  },
  {
    title: "LocalMart POS (Offline Web POS)-Current development",
    description: "An offline-first Point of Sale system designed for local retail stores, built with Spring Boot and Thymeleaf. Developed core features including product and inventory management, batch stock-in via Excel, barcode-based sales, customer management, loyalty points, discounts, payment processing, receipts, sales tracking, and role-based access for administrators and cashiers.",
    techStack: ["Java", "Spring Boot", "Spring Security","Thymeleaf","SQLite","JPA","Bootstrap","Apache POI"],
    githubUrl: "https://github.com/Leng201202/POS-LocalMarts",
    demoUrl: "",
    category: "FullStack",
    duration: "2026 - Present"
  }
  ,
  {
    title: "Landing Page (KorvexTech)",
    description: "A modern landing page website for a digital service company, showcasing services like web development and portfolio projects. Designed to accept job requests and highlight digital solutions.",
    techStack: ["React", "JavaScript", "Netlify"],
    githubUrl: "https://github.com/Leng201202/Korvex-Digital-Service", // Add GitHub link if available
    demoUrl: "https://korvextech.netlify.app/",
    category: "Frontend",
    duration: "2026"
  }
];

export const experience = [
  {
    role: "Partime Backend Developer",
    company: "IT Department, Mae Fha Luang University",
    duration: "Aug 2025 - May 2026",
    description: "Developed and maintained backend services for an E-Questionnaire web application using Node.js. Designed and integrated RESTful APIs, implemented database operations, and collaborated with the development team to deliver secure and reliable features for academic and administrative users."
  },
  {
    role: "Partime Backend Developer",
    company: "MLii Department, Mae Fha Luang University",
    duration: "May 2026 - June 2026",
    description: "Developed backend services for the Perceptual Learning Style Preference Questionnaire (PLSP) system using NestJS and TypeScript. Built RESTful APIs, implemented questionnaire management, anonymous guest submissions, result processing, reporting features, and audit logging while ensuring scalability and maintainability."
  }
];

export const education = [
  {
    degree: "Bachelor of Software Engineering",
    institution: "Mae Fha Luang University",
    duration: "2023 - Present",
    description: "Major in Software Engineering - Application Development Track."
  }
];

export const certifications = [
  {
    title: "Frontier Tech Leaders Programme: Myanmar Machine Learning Bootcamp",
    issuer: "UNDP / UN Technology Bank / SDG AI Lab",
    date: "2025",
    image: "/certificates/certificate-ML.png"
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Coursera",
    date: "2026",
    image: "/certificates/certificate-aws.png"
  }
];
