/**
 * Centralized portfolio data configuration.
 * Update remaining bracketed placeholders (like [YOUR EMAIL]) with your own details
 * before deploying your portfolio.
 */

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Perumal',
    // Leave empty to auto-derive initials from name,
    // or set custom initials explicitly (e.g., 'P' or 'PK').
    initials: 'P',
    title: 'Full-Stack Developer | Cybersecurity Enthusiast',
    heroSummary:
      'Computer Science and Engineering (Cyber Security) student at Anna University building practical full-stack web applications and exploring modern, secure software architectures.',
    introduction:
      'I am a Computer Science and Engineering student specializing in Cyber Security, passionate about web development, emerging technologies, and problem-solving. I enjoy building practical applications and exploring modern technologies. My goal is to become a skilled software developer while continuously improving my technical knowledge and development skills.',
    goals: [
      'Build reliable, practical full-stack web applications using modern frontend and backend architectures.',
      'Strengthen core foundations in cybersecurity principles, secure coding, and software engineering.',
      'Explore emerging technologies across artificial intelligence and scalable web development.',
      'Grow into a versatile software developer through continuous learning and hands-on problem-solving.',
    ],
  },

  education: {
    degree: 'B.E. Computer Science and Engineering (Cyber Security)',
    university: 'Anna University',
    academicYear: '2nd Year',
    cgpa: '8.5',
    status: 'Currently in 2nd Year',
    focusNotes: [
      'Specializing in Cyber Security within the Computer Science and Engineering curriculum.',
      'Applying software engineering concepts across full-stack web projects and database systems.',
      'Maintaining an academic standing of 8.5 CGPA while expanding hands-on development experience.',
    ],
  },

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Responsive interfaces & interactive client applications',
      accent: 'blue',
      items: [
        { name: 'HTML5', icon: 'html' },
        { name: 'CSS3', icon: 'css' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'React.js', icon: 'react' },
        { name: 'Bootstrap', icon: 'bootstrap' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'RESTful services, business logic & server runtimes',
      accent: 'cyan',
      items: [
        { name: 'Java', icon: 'java' },
        { name: 'Spring Boot', icon: 'spring' },
        { name: 'Node.js', icon: 'node' },
        { name: 'Express.js', icon: 'express' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Structured relational & document data persistence',
      accent: 'blue',
      items: [
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'MySQL', icon: 'mysql' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools and Technologies',
      subtitle: 'Version control, containerization & developer workflow',
      accent: 'cyan',
      items: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Docker', icon: 'docker' },
        { name: 'VS Code', icon: 'vscode' },
      ],
    },
  ],

  coreInterests: [
    {
      title: 'Full-Stack Development',
      icon: 'layers',
      description: 'Connecting intuitive React frontends with structured backend APIs and databases.',
    },
    {
      title: 'Cybersecurity',
      icon: 'shield',
      description: 'Studying security fundamentals and building applications with security awareness.',
    },
    {
      title: 'Artificial Intelligence',
      icon: 'sparkles',
      description: 'Exploring practical AI integration for accessible and impactful software solutions.',
    },
    {
      title: 'Software Development',
      icon: 'terminal',
      description: 'Writing clean, maintainable code and continuously sharpening problem-solving skills.',
    },
  ],

  projects: [
    {
      id: 'breaklingual',
      title: 'BreakLingual',
      category: 'AI & Inclusive Education',
      visualType: 'ai-edu',
      description:
        'An AI-powered inclusive education platform designed to support regional language learning and accessibility.',
      technologies: ['React.js', 'Java', 'Spring Boot', 'MongoDB', 'Docker'],
      highlights: [
        'Supports regional language learning and accessible educational workflows',
        'Full-stack architecture pairing React.js with Java and Spring Boot',
        'Data persistence in MongoDB with containerized Docker support',
      ],
      // Replace with your live GitHub repository URL if moved
      githubUrl: 'https://github.com/perumal2008/break-lingual',
    },
    {
      id: 'export-buyer-dashboard',
      title: 'Export Buyer Dashboard',
      category: 'Web Dashboard Application',
      visualType: 'dashboard',
      description:
        'A web-based dashboard project focused on organizing and presenting export buyer information.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'Bootstrap', 'REST APIs'],
      highlights: [
        'Structured presentation and organization of export buyer information',
        'Interactive React.js frontend styled with responsive dashboard layouts',
        'Backend API layer powered by Node.js and Express.js',
      ],
      // Replace with your live GitHub repository URL if moved
      githubUrl: 'https://github.com/perumal2008/export-buyer-dashboard',
    },
  ],

  contact: {
    email: 'perumal192008@gmail.com',
    linkedin: 'https://www.linkedin.com/in/perumal2008',
    github: 'https://github.com/perumal2008',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
};
