import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    nextjs,
    nodejs,
    react,
    summiz,
    tailwindcss,
    threads,
} from "../assets/icons";

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: react,
        name: "React.js",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: express,
        name: "Express.js",
        type: "Backend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
];

export const experiences = [
    {
        title: "Full Stack Developer Intern",
        company_name: "KineticDrive Private Limited",
        icon: meta,
        iconBg: "#a2d2ff",
        date: "Nov 2025 - Present",
        points: [
            "Developed and deployed features for a production-level Hospital Management System using Next.js, Node.js, and MongoDB.",
            "Built and managed a centralized Admin Dashboard for handling appointments, doctors, tests, and blogs.",
            "Implemented RESTful APIs and Web Push Notifications for real-time updates and seamless data flow.",
            "Integrated WhatsApp Business API (Meta) for automated booking and notification workflows.",
            "Collaborated with team members to test, debug, and deploy features, improving overall system performance and reliability.",
        ],
    },
    {
        title: "Machine Learning with Python Intern",
        company_name: "YHills Edutech Private Limited",
        icon: starbucks,
        iconBg: "#fbc3bc",
        date: "Oct 2024 - Dec 2024",
        points: [
            "Completed a comprehensive 2-month internship focusing on Machine Learning algorithms and data analysis using Python.",
            "Gained hands-on experience in data preprocessing, feature engineering, and model evaluation.",
            "Applied theoretical concepts to build predictive models and analyze real-world datasets.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Khushi-868',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/khushi-agarwal-68bb28231/',
    }
];

export const projects = [
    {
        iconUrl: estate,
        theme: 'btn-back-blue',
        name: 'Hospital Management Web Application',
        description: 'Full-stack healthcare platform built with Next.js, Node.js, and MongoDB. Features appointment booking, test scheduling, medicine delivery, Admin Dashboard, and Web Push Notifications.',
        link: 'https://www.newsamarthhospital.in/',
    },
    {
        iconUrl: car,
        theme: 'btn-back-green',
        name: 'EasyGo Cabs (Cab Booking Platform)',
        description: 'Cab booking platform with real-time booking interface, responsive UI, and WhatsApp Business API (Meta) integration for automated booking confirmations and notifications.',
        link: 'https://www.easygocabs.com',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-pink',
        name: 'BookNest (MERN Stack Web Application)',
        description: 'Full-stack online bookstore using MongoDB, Express.js, React.js, and Node.js. Features JWT authentication, role-based access control, and an Admin Dashboard to manage books and users.',
        link: 'https://booknest-online-store-5.onrender.com/',
    },
];