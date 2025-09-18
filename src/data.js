// data.js - Contains all static data and utility functions

export const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack React application with advanced shopping features",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    featured: true
  },
  {
    title: "AI Dashboard",
    description: "Interactive dashboard with real-time analytics and AI insights",
    tech: ["React", "D3.js", "Python", "TensorFlow"],
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
  },
  {
    title: "AI E-Learning Platform",
    description: "MERN stack educational platform with AI-driven personalized learning paths and real-time progress tracking",
    tech: ["React", "Node.js", "Firebase", "Express", "MongoDB"],
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
  },
  {
    title: "Shopify E-Commerce Store",
    description: "Complete e-commerce solution with custom theme, payment integration, and inventory management",
    tech: ["Shopify", "Liquid", "JavaScript", "CSS", "Payment APIs"],
    image: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
  }
];

export const skills = [
  { 
    name: "Frontend Development", 
    level: 95, 
    color: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)" 
  },
  { 
    name: "UI/UX Design", 
    level: 88, 
    color: "linear-gradient(90deg, #f093fb 0%, #f5576c 100%)" 
  },
  { 
    name: "Performance Optimization", 
    level: 92, 
    color: "linear-gradient(90deg, #ffecd2 0%, #fcb69f 100%)" 
  },
  { 
    name: "Team Leadership", 
    level: 85, 
    color: "linear-gradient(90deg, #a8edea 0%, #fed6e3 100%)" 
  }
];

export const personalInfo = {
  name: "Muhammad Shmaiam",
  title: "Creative Developer",
  greeting: "Hello, I'm",
  subtitle: "Crafting digital experiences that blend innovation with beautiful design",
  about: [
    "I'm a passionate full-stack developer with 1+ year of experience creating digital solutions that make a difference. I specialize in React, Node.js, and modern web technologies.",
    "When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, or mentoring aspiring developers."
  ],
  social: {
    github: "https://github.com/Shmaiam",
    linkedin: "https://www.linkedin.com/in/muhammad-shmaiam-b057b0283/",
    email: "mailto:shmaiamking@gmail.com"
  }
};

export const navigationItems = ['home', 'about', 'projects', 'contact'];

// Utility functions
export const scrollToSection = (sectionId) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
};

export const getErrorMessage = (error) => {
  let errorMessage = 'Failed to send message. ';
  if (error.code === 'permission-denied') {
    errorMessage += 'Database permissions issue.';
  } else if (error.code === 'unavailable') {
    errorMessage += 'Database temporarily unavailable.';
  } else if (error.code === 'invalid-argument') {
    errorMessage += 'Invalid data provided.';
  } else {
    errorMessage += 'Please try again.';
  }
  return errorMessage;
};