/*
 * Portfolio content.
 * Keep this file as the single source of truth for personal details.
 * Add real links only when you have them; empty URLs are intentionally omitted.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "David Simionov",
    image: "assets/images/david.jpg",
    initials: "DS",
    role: "Computer Science and Engineering Student",
    city: "Kočani, North Macedonia",
    age: "21",
    city: "Kočani",
    country: "North Macedonia",
    sidebarBio: "Computer Science student focused on software engineering and web development.",
    heroEyebrow: "HELLO, I'M DAVID",
    heroDescription: "I study Computer Science and Engineering at FINKI, focusing on Software Engineering and Information Systems. I'm passionate about programming, web development and real-world applications.",
    aboutDescription: "Computer Science and Engineering student at FINKI, specializing in Software Engineering and Information Systems.",
    // Add the real PDF path when your CV is ready, e.g. "assets/david-simionov-cv.pdf".
    cvUrl: ""
  },

  about: {
  lead: "My journey into programming started during my primary school years and has gradually developed into a strong passion for software development and technology.",

  paragraphs: [
    "My interest in programming began while attending Strasho Pindzur Primary School in Cheshinovo-Obleshevo. During those early school years, I developed a genuine love for programming, which became one of the interests I wanted to pursue in the future.",

    "I continued my education at SOU \"Ljupčo Santov\" in Kočani, where I studied subjects related to mathematics and programming. These subjects helped me develop logical thinking, analytical skills and a deeper interest in technology and problem-solving.",

    "Today, I am a Computer Science and Engineering student at the Faculty of Computer Science and Engineering (FINKI) in Skopje, specializing in Software Engineering and Information Systems. My university studies allow me to expand my knowledge of programming, algorithms, databases, software development and web technologies.",

    "Besides my academic education, I enjoy working on personal projects, exploring new technologies and turning ideas into practical applications. I am continuously improving my skills and looking for opportunities to grow as a software developer."
  ],

  highlights: [
    {
      label: "Primary School",
      value: "Strasho Pindzur — Cheshinovo-Obleshevo"
    },
    {
      label: "High School",
      value: "SOU Ljupčo Santov — Kočani"
    },
    {
      label: "University",
      value: "FINKI — Skopje"
    },
    {
      label: "Degree",
      value: "Computer Science and Engineering"
    },
    {
      label: "Specialization",
      value: "Software Engineering and Information Systems"
    },
    {
      label: "University Dates",
      value: "October 2024 – Present"
    }
  ],

  focusAreas: [
    "Software Development",
    "Web Development",
    "Problem Solving",
    "Programming",
    "Building Real-World Applications"
  ]
},

  // Only technologies explicitly confirmed in the supplied project descriptions are listed here.
  skillGroups: [
  {
    category: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML5", "CSS", "JavaScript"]
  },
  {
    category: "Backend Development",
    description: "Programming languages used for application logic and problem solving.",
    skills: ["Java", "C++", "Python"]
  },
  {
    category: "Database Development",
    description: "Working with relational data and database queries.",
    skills: ["SQL"]
  },
  {
    category: "Tools & Version Control",
    description: "Tools for source control, collaboration and development environments.",
    skills: ["Git", "GitHub", "Docker"]
  }
],

  // Used by the animated technology strip on the homepage.
  skills: [
  { name: "HTML5", category: "Frontend Development" },
  { name: "CSS", category: "Frontend Development" },
  { name: "JavaScript", category: "Frontend Development" },
  { name: "Java", category: "Backend Development" },
  { name: "C++", category: "Backend Development" },
  { name: "Python", category: "Backend Development" },
  { name: "SQL", category: "Database Development" },
  { name: "Git", category: "Tools & Version Control" },
  { name: "GitHub", category: "Tools & Version Control" },
  { name: "Docker", category: "Tools & Version Control" }
],

  projects: [
    {
      name: "Where Did My Money Go?",
      displayName: "Where Did My Money Go?",
      image: "assets/images/money.jpg",
      period: "Sep 2026 – Present",
      description: "A personal finance web application designed to help users understand where their money goes and manage their spending more effectively.",
      features: [
        "Expense tracking and transaction history",
        "Spending analytics and insights",
        "Monthly budgets",
        "Savings goals",
        "Subscription tracking",
        "Monthly spending reviews",
        "Can I Afford This? tool",
        "Responsive mobile-first design",
        "Local data storage and CSV export"
      ],
      buildDescription: "Built with HTML, CSS and JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript"],
      url: "https://where-did-my-money-g.netlify.app/",
      status: "Ongoing"
    },
    {
      name: "ElectroZone",
      displayName: "ElectroZone — E-commerce Web Application",
      image: "assets/images/electro.jpg",
      period: "",
      description: "Developed a responsive e-commerce web application for electronics, featuring product listings, category and price filtering, search functionality, a shopping cart, and a dynamic user interface using HTML, CSS and JavaScript.",
      features: [
        "Product listings",
        "Category and price filtering",
        "Search functionality",
        "Shopping cart",
        "Dynamic user interface"
      ],
      buildDescription: "Built with HTML, CSS and JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript"],
      url: "https://david-simionov.github.io/ElectroZone/"
    }
  ],

  journey: [
    {
      period: "Oct 2024 – Present",
      title: "Faculty of Computer Science and Engineering (FINKI)",
      image: "assets/images/finki.webp",
      subtitle: "Bachelor's degree, Computer Science and Engineering",
      description: "Studying Computer Science and Engineering with a focus on Software Engineering and Information Systems. Building knowledge in programming, data structures, algorithms, object-oriented design, databases and web technologies.",
      placeholder: false
    },
    {
      period: "Sep 2020 – Jun 2024",
      title: 'SOU "Ljupčo Santov" — Kočani',
      image: "assets/images/sou.jpg",
      subtitle: "High School Diploma, General Education",
      description: "Focused on mathematics, logical problem-solving and introductory programming subjects, building a strong foundation for further studies in computer science and engineering.",
      placeholder: false
    }
  ],

  contact: {
  heading: "Have an idea?",
  accentHeading: "Let's talk.",
  description: "For questions, collaborations or a friendly hello, choose the contact channel that works best for you.",
  location: "Kočani, North Macedonia",
  note: "Feel free to reach out.",
  email: "YOUR_CORRECT_EMAIL",
  github: "https://github.com/David-Simionov",
  linkedin: "https://www.linkedin.com/in/david-simionov-6a1b7a39a/",
  instagram: "https://www.instagram.com/simionovd_5/",
  emptyMessage: "Contact links will appear here once they are added in data.js."
}
};
