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
    githubUrl: "", // Add GitHub link if available
    demoUrl: "https://chatky.onrender.com/",
    category: "Full Stack",
  },
  {
    title: "Fortune Tarot App",
    description: "A mobile app project for tarot readings, built with React Native and Firebase.",
    techStack: ["React Native", "Firebase"],
    githubUrl: "", // Add GitHub link if available
    demoUrl: "https://shorturl.at/m514t",
    category: "Mobile App",
  },
  {
    title: "Bike Rental System",
    description: "A university bike rental system allowing users to rent bikes by hour or distance. Built with React for the frontend and Java Spring Boot for the backend, providing RESTful APIs for rental management. Deployed as a full-stack project.",
    techStack: ["React", "Java", "Spring Boot"],
    githubUrl: "", // Add GitHub link if available
    demoUrl: "https://bike-rental-system-w6z6.onrender.com/",
    category: "Full Stack",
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
    duration: "Aug 2025 - Present",
    description: "Developed backend services using Node JS to support a E-Questioniare web application. Built and integrated RESTful APIs to enable secure and efficient communication services."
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
  }
];
