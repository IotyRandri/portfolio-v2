import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title:
    "Ioty Randrianarivo — Full-stack Web & Mobile Developer, Cybersecurity Enthusiast",
  author: "Ioty Randrianarivo",
  description:
    "Software Engineer currently based in Antananarivo, Madagascar, open to international positions, whether remote, on-site, or hybrid. I specialize in web application development, although mobile development, cybersecurity, and any Unix/Linux intrigue me as well.",
  lang: "en",
  siteLogo: "/profile-pic-small.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "Tech Stack", href: "#tech-stack" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    {
      text: "LinkedIn",
      href: "https://www.linkedin.com/in/ioty-randrianarivo-181b17275",
    },
    { text: "Github", href: "https://github.com/IotyRandri" },
    { text: "Gitlab", href: "https://gitlab.com/IotyRandri/" },
    { text: "Whatsapp", href: "https://wa.me/261327810266/" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Ioty Randrianarivo",
    specialty:
      "IT Enthusiast - Web & Mobile Developer, Cybersecurity, Data Analyst",
    summary:
      "Developer currently based in Antananarivo, Madagascar. \n" +
      "I specialize in web application development, whether front-end or back-end, although I can also handle mobile development, as well as database creation,management or application maintenance. \n" +
      "I also have an interest in everything that is related to cybersecurity, data analysis, or anything related to Unix/Linux as well.",
    email: "randrianarivoioty@gmail.com",
  },
  experience: [
    {
      company: "SGI Madagascar",
      position: "Full-stack Web Developer & Engineer",
      startDate: "April 2026",
      endDate: "Until Today",
      summary: [
        "I assisted and am developing a web application for a bank, to help keep track of the loans they lend to their clients. From its conception, implementation, to its deployment and maintenance, I assisted, participated, and contributed in all software development cycles. On the front-end, I used React.js, on the back-end Node.js and Prisma, and PostgreSQL for the database.",
        "I implemented / am implementing multiple functionalities and features on the web app, from the login page, dashboard(s), user management for administrators, calculation of delayed payments and interests, and many others. The new web application helped improve time management by approximately 30% thanks to its transfer to the digital compared to its old native and slow paperwork. The digital transfer not only helped with time management, but also helped enhance and inform decision-making for the bank.",
        "AGILE project management",
      ],
    },
    {
      company: "Pilgrimage SARLU",
      position: "Full-stack Remote Web Developer & Engineer",
      startDate: "January 2025",
      endDate: "August 2025",
      summary: [
        "Developed and integrated a web application for an online private coaching platform to help students and business owners on their journey to career or personal development.",
        "Participated in all of the software development cycles, from its conception, development, to its deployment.",
        "Developed and integrated web pages based on Figma mock-ups, working closely with the design team.",
        "Optimised the front-end of web pages for production environment, from project configurations to code refactoring.",
        "Developed and integrated REST APIs on the front-end, calling other back-end REST APIs. Worked closely with the front-end, back-end, as well as the design team for maximum productivity. On the front-end, I used Next.js as well as React.js, Springboot for the back-end, and PostgreSQL for the database.",
        "Remote work",
        "AGILE project management",
      ],
    },
    {
      company: "PSI Madagascar",
      position: "Full-stack Web Developer & Engineer Intern",
      startDate: "August 2023",
      endDate: "January 2024",
      summary: [
        "Developed, conceived, and implemented two new web applications for the supervision of the transfer of intrants for a private health company.",
        "From its conception, development, integration, to its deployment to a test environment, I assisted, participated, and contributed in almost all main software development cycles.",
        "I integrated and developed many useful features for the company through the web application, going from login pages, user management, dashboards, to Google Maps localisation and supervision.",
        "On the front-end, I used React.js. On the back-end, I used PHP, as well as Node.js with Express. For the database, I used MySQL.",
      ],
    },
  ],
  projects: [
    {
      name: "Beauty Saloon App",
      summary:
        "A salon booking platform where clients can schedule and review appointments, while administrators manage bookings, personels and salon services.",
      linkPreview: "https://beauty-saloon-mean.vercel.app/",
      linkSource: "https://gitlab.com/IotyRandri/m1p11mean-ioty-erico",
      image: "/kalanoro-beauty-saloon-screenshot.png",
    },
    {
      name: "Migration API App",
      summary:
        "A web app that lets its users supervise the migration of medical supplies from one place to another, in remote locations around Madagascar. (No source code or preview available for this project due to its confidentiality)",
      disabled: true,
      linkPreview: "/",
      linkSource: "/",
      image: "/shopify-clon.png",
    },
    {
      name: "SGI MADA App",
      summary:
        "A web app that lets its administrators access the core features of its bank, from user management, dashboards, to loan management, and many much more.",
      disabled: true,
      linkPreview: "/",
      linkSource: "/#",
      image: "/SGI-MADA-App-screenshot.png",
    },
  ],
  techStack: [
    {
      name: "Frontend",
      technologies: ["Angular", "React.js", "Next.js"],
    },
    {
      name: "Backend",
      technologies: ["Python", "Node.js", "Express", "PHP", "Spring Boot"],
    },
    {
      name: "Databases & ORM",
      technologies: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Prisma",
        "Spring Data JPA",
      ],
    },
    {
      name: "Project Management & Version Control",
      technologies: ["Git", "GitHub", "GitLab", "Jira"],
    },
  ],
  about: {
    description: `
      Hi, I’m Ioty Randrianarivo, a Web and Mobile Developer who turns ideas into simple, effective digital experiences. With a background in computer science, web development, and cybersecurity, I bring creativity and technology together.

      From concept to launch, I build user-friendly applications that solve real needs and push possibilities forward. My work spans landing pages to complex web apps, with performance, security, and scalability always in mind.
    `,
    image: "/profile-pic.jpg",
  },
};

// #5755ff

// #5cff7fe5
