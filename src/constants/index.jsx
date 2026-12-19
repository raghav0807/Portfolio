import {
  // FaXTwitter,
  FaGithub,
  FaLinkedin,
  // FaLeetcode,
  // FaFacebook,
  // FaDiscord,
  FaInstagram,
  // FaCode,
} from "react-icons/fa6";

import projectImage1 from "../assets/project1.jpeg";
import projectImage2 from "../assets/project2.jpeg";
import projectImage3 from "../assets/project3.jpeg";
import projectImage4 from "../assets/project4.jpeg";
import projectImage5 from "../assets/project5.jpeg";
import projectImage6 from "../assets/project6.jpeg";

import { RiReactjsLine } from "react-icons/ri";
// import { TbBrandNextjs } from "react-icons/tb";
import { SiMongodb } from "react-icons/si";
// import { DiRedis } from "react-icons/di";
import { FaNodeJs } from "react-icons/fa";
// import { BiLogoPostgresql } from "react-icons/bi";
// import { RiReactjsLine } from "react-icons/ri";
import { FaEnvelope } from "react-icons/fa";
import {
  SiMysql,
  SiJavascript,
  SiPython,
  SiSpringboot,
  SiAngular,
  SiPostgresql,
  SiAnsible,
  SiLeetcode,
  // SiMongodb,
  SiTailwindcss,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

export const NAVIGATION_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Bio", href: "#bio" },
  { label: "Skills", href: "#skills" },
  { label: "Work Experience", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  name: "Raghav Agiwal",
  greet: "Hello, I'm Raghav Agiwal! 👋",
  description:
    "A Computer Science graduate from IIIT Vadodara, currently working as a Digital Specialist Engineer at Infosys. I enjoy building software solutions, solving problems, and exploring technologies, with a strong interest in Java, Spring Boot, Backend Development, and Full-Stack Engineering.",
};

export const PROJECTS = [
  {
    id: 1,
    name: "Personal Portfolio",
    description:
      "A personal portfolio website built with React and Tailwind CSS to showcase my skills, projects, and contact information. Features responsive design and smooth navigation for an optimized user experience.",
    image: projectImage1,
    githubLink: "https://github.com/raghav0807/Portfolio",
  },
  {
    id: 10,
    name: "HealthAssist AI",
    description:
      "An AI-powered healthcare assistant built using Spring Boot and Spring AI. Implements Retrieval-Augmented Generation (RAG) to provide context-aware responses using a curated healthcare knowledge base.",
    image: projectImage4,
  },
  {
    id: 11,
    name: "Twitter Clone - Microservices",
    description:
      "A microservices-based social media application built using Java and Spring Boot, featuring User and Tweet services, JWT authentication, Consul service discovery, API Gateway, and MySQL.",
    image: projectImage2,
  },
  {
    id: 2,
    name: "Hotel Management System",
    description:
      "A full-stack hotel management website built using React, Node.js & MySQL, secure JWT-based user authentication. Users can apply multiple filters to book hotels based on preferences & integrated a complaint system.",
    image: projectImage2,
    githubLink: "https://github.com/raghav0807/Hotel-Management-Website",
  },

  {
    id: 3,
    name: "Chat Application",
    description:
      "Developed a real-time full-stack web chat application with React and node.js, integrating features through multiple APIs. Enhanced user engagement & interactivity with customizable chat rooms.",
    image: projectImage5,
    githubLink: "https://github.com/raghav0807/Chat-App",
  },
  {
    id: 4,
    name: "Rainfall Data Analysis",
    description:
      "Designed rainfall data trends using advanced statistical methods and visualisations, allowing stakeholders to interact with historical rainfall data, thereby improving accessibility & understanding of trends.",
    image: projectImage4,
    githubLink:
      "https://github.com/raghav0807/Rainfall-Data-Analysis-Visualization-",
  },
  {
    id: 5,
    name: "Job Portal",
    description:
      "A comprehensive job portal enabling recruiters to post, update, and manage job listings efficiently. Applicants benefit from advanced search, filtering options, and seamless job application management.",
    image: projectImage3,
    githubLink: "https://github.com/raghav0807/Job-Portal",
  },
  {
    id: 6,
    name: "Footwear E-Commerce Website",
    description:
      "A responsive footwear e-commerce website built with React.js and styled using TailwindCSS. Features include dynamic product displays, filtering options, and a visually appealing UI.",
    image: projectImage6,
    githubLink: "https://github.com/raghav0807/Shoe-Footwear-Website",
  },
  {
    id: 7,
    name: "Interactive Kanban Board",
    description:
      "A responsive Kanban board built with React.js to organize and manage tasks dynamically. Features include grouping by status, user, or priority, custom sorting, and persistent user preferences.",
    image: projectImage1,
    githubLink: "https://github.com/raghav0807/Interactive-Kanban-Board",
  },
  {
    id: 8,
    name: "Tic-Tac-Toe Game",
    description:
      "An interactive and classic Tic-Tac-Toe game built using HTML, CSS, and JavaScript. The application provides an engaging and fun user experience with a clean design and responsive gameplay.",
    image: projectImage2,
    githubLink: "https://github.com/raghav0807/Tic-Tac-Toe",
  },
  {
    id: 9,
    name: "To-Do App",
    description:
      "A user-friendly task management application developed with React for managing daily tasks. Users can easily add, edit, delete, and mark tasks as complete, ensuring a smooth and productive workflow.",
    image: projectImage5,
    githubLink: "https://github.com/raghav0807/To-Do-App",
  },
];

export const BIO = [
  "I'm Raghav Agiwal, a Computer Science graduate from IIIT Vadodara, currently working as a Digital Specialist Engineer at Infosys. I enjoy designing and developing software applications, with a strong interest in backend engineering, Java, Spring Boot, and full-stack development.",
  "Previously, I worked as a Software Developer Intern at Odoo India, where I contributed to ERP development and customization using Python, JavaScript, Odoo ORM, XML, and PostgreSQL. I also gained frontend and full-stack development experience during my internship at Localitaz Geofencing Innovations.",
  "I enjoy solving challenging problems, exploring new technologies, and continuously improving my engineering skills. Beyond coding, I've been involved in college leadership activities, serving as General Secretary of the Carrom Club and representing IIIT Vadodara in inter-IIIT cricket events.",
];

export const SKILLS = [
  {
    icon: <FaJava className="text-4xl text-orange-600 lg:text-5xl" />,
    name: "Java",
    experience: "2+ years",
  },
  {
    icon: <SiSpringboot className="text-4xl text-green-600 lg:text-5xl" />,
    name: "Spring Boot",
    experience: "Learning & Development",
  },
  {
    icon: <SiAngular className="text-4xl text-red-600 lg:text-5xl" />,
    name: "Angular",
    experience: "Learning & Development",
  },
  {
    icon: <SiPostgresql className="text-4xl text-blue-600 lg:text-5xl" />,
    name: "PostgreSQL",
    experience: "Hands-on",
  },
  {
    icon: <SiAnsible className="text-4xl text-red-500 lg:text-5xl" />,
    name: "Ansible",
    experience: "Learning & Development",
  },
  {
    icon: <RiReactjsLine className="text-4xl text-cyan-400 lg:text-5xl" />,
    name: "React",
    experience: "1+ years",
  },
  {
    icon: <SiMysql className="text-4xl text-blue-600 lg:text-5xl" />,
    name: "MySQL",
    experience: "1+ year",
  },
  {
    icon: <SiJavascript className="text-4xl text-yellow-500 lg:text-5xl" />,
    name: "JavaScript",
    experience: "1+ years",
  },
  {
    icon: <SiMongodb className="text-4xl text-green-600 lg:text-5xl" />,
    name: "MongoDB",
    experience: "1+ years",
  },
  {
    icon: <FaNodeJs className="text-4xl text-green-600 lg:text-5xl" />,
    name: "Node.js",
    experience: "1+ years",
  },
  {
    icon: <SiTailwindcss className="text-4xl text-sky-400 lg:text-5xl" />,
    name: "Tailwind CSS",
    experience: "2+ year",
  },
  {
    icon: <SiPython className="text-4xl text-blue-500 lg:text-5xl" />,
    name: "Python",
    experience: "1+ years",
  },
];

export const EXPERIENCES = [
  {
    title: "Digital Specialist Engineer",
    company: "Infosys",
    duration: "December 2025 - Present",
    description:
      "Working as a Digital Specialist Engineer, focusing on continuous technical learning, software development, and strengthening my understanding of enterprise applications, backend technologies, and cloud fundamentals.",
  },
  {
    title: "Software Developer Intern",
    company: "Odoo India Private Limited",
    duration: "February 2025 - August 2025",
    description:
      "Worked on developing and customizing Odoo ERP applications using Python, JavaScript, Owl, Odoo ORM, XML, QWeb, and PostgreSQL. Contributed to POS receipt customization, multi-unit product display, salesperson selection, and custom business modules, improving usability and streamlining business workflows.",
  },
  {
    title: "Full Stack Developer Intern",
    company: "Site Guru",
    duration: "November 2024 - January 2025",
    description:
      "Worked on various web development projects, focusing on improving site performance and user experience. Used React and JavaScript to optimize responsive UI components and worked with backend integrations to improve data flow and application functionality.",
  },
  {
    title: "Software Developer Intern",
    company: "Localitaz Geofencing Innovations Private Limited",
    duration: "January 2024 - July 2024",
    description:
      "Worked on the Koburg footwear e-commerce website, developing responsive and interactive user interfaces using React, JavaScript, and Tailwind CSS. Collaborated on frontend development and backend integration, including JWT-based authentication.",
  },
  {
    title: "Apprentice",
    company: "ChatSphere",
    duration: "August 2023 - December 2023",
    description:
      "Developed a full-stack web chat application using React and Node.js, designed to enhance user interactivity and engagement. This all-in-one platform allows users to ask questions, generate chat summaries, listen to songs based on their mood, and check weather conditions, among other features. By integrating multiple APIs, I created a seamless experience that fosters user interaction and satisfaction. The application significantly boosted engagement metrics and established a robust framework for future enhancements.",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Indian Institute of Information Technology, Vadodara",
    duration: "December 2021 - May 2025",
    description:
      "Graduated with a CGPA of 7.89/10. Actively participated in technical and extracurricular activities, served as General Secretary of the Carrom Club, and represented the institute in inter-IIIT cricket events.",
  },
  {
    degree: "Class 12th",
    institution:
      "Navjeevan Sikshan Sansthan Senior Secondary School, Sikar (RBSE Board)",
    duration: "2019 - 2020",
    description:
      "Secured 85%, with a focus on science and mathematics, building a solid foundation for higher studies in computer science.",
  },
  {
    degree: "Class 10th",
    institution:
      "Pyari Devi Taparia Senior Secondary School, Salasar, Churu (RBSE Board)",
    duration: "2017 - 2018",
    description:
      "Achieved a score of 96.17%, showcasing strong academic performance in key subjects.",
  },
  //   institution: "Pyari Devi Taparia Senior Secondary School, Salasar, Churu (RBSE Board)",
];

export const SOCIAL_MEDIA_LINKS = [
  {
    href: "https://www.instagram.com/raghav_agiwal_08/",
    icon: <FaInstagram fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://github.com/raghav0807",
    icon: <FaGithub fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://www.linkedin.com/in/raghavagiwal/",
    icon: <FaLinkedin fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://leetcode.com/raghavagiwal20",
    icon: <SiLeetcode fontSize={25} className="hover:opacity-80" />,
  },

  {
    href: "mailto:raghavagiwal20@gmail.com",
    icon: <FaEnvelope fontSize={25} className="hover:opacity-80" />,
  },
];
