export const portfolioData = {
  personal: {
    name: 'Esakki Durai',
    title: 'Full Stack Software Developer | Java Backend Developer | Spring Boot Developer',
    subTitle: 'BCA Student graduating in 2027',
    location: 'Coimbatore, Tamil Nadu, India',
    email: 'esakkidurai5600@gmail.com',
    phone: '+91 8610267218',
    resumeUrl: '/resume/Esakki_Durai_Resume.pdf',
    githubUrl: 'https://github.com/EsakkiDurai5602',
    linkedinUrl: 'https://www.linkedin.com/in/esakki-durai-s',
    leetcodeUrl: 'https://leetcode.com/u/esakki_durai_',
    leetcodeUsername: 'esakki_durai_',
    bio: 'BCA student and full-stack developer focused on Java backend engineering, REST APIs, secure application design, and practical cloud deployment using Spring Boot, React.js, AWS, Docker, and Linux.',
    about: 'I am a BCA student at Rathinam Global University, graduating in 2027, with a strong interest in backend engineering and full-stack development. My core strengths include Java and Spring Boot development, building REST APIs, integrating databases, and deploying applications on AWS EC2 with Docker. I have also worked on a MERN Stack internship, and I consistently strengthen my problem-solving ability by solving 350+ LeetCode problems in Java. I am actively looking for entry-level Software Developer, SDE-1, Java Backend Developer, or Full Stack Developer opportunities.'
  },
  
  skills: [
    {
      category: 'Programming Languages',
      items: ['Java', 'JavaScript', 'SQL', 'Python']
    },
    {
      category: 'Frontend Development',
      items: ['HTML', 'CSS', 'React.js', 'React Router', 'Vite', 'Bootstrap', 'Tailwind CSS']
    },
    {
      category: 'Backend Development',
      items: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'MVC']
    },
    {
      category: 'Database Systems',
      items: ['MySQL', 'PostgreSQL', 'MongoDB']
    },
    {
      category: 'Cloud & DevOps',
      items: ['AWS EC2', 'AWS IAM', 'Docker', 'Docker Compose', 'Linux', 'Git', 'GitHub']
    },
    {
      category: 'Tools & IDEs',
      items: ['IntelliJ IDEA', 'VS Code', 'Postman', 'Maven', 'npm']
    },
    {
      category: 'Core CS Concepts',
      items: ['OOP', 'DSA', 'DBMS', 'REST API Design', 'Exception Handling', 'Validation', 'Authentication and Authorization']
    }
  ],

  internship: {
    role: 'MERN Stack Developer Intern',
    company: 'CodingBlocks',
    period: 'May 2026 – Jul 2026',
    location: 'Remote',
    highlights: [
      'Developed REST APIs using Node.js and Express.js.',
      'Implemented JWT authentication and authorization for secure application access.',
      'Designed MongoDB schemas using Mongoose for scalable data management.',
      'Integrated frontend and backend functionality while collaborating using Git and GitHub.'
    ]
  },

  coding: {
    problemsSolved: '350+',
    platform: 'LeetCode',
    username: 'esakki_durai_',
    skillsHighlighted: ['Arrays', 'Strings', 'Sliding Window', 'Binary Search', 'Recursion', 'Dynamic Programming', 'Stacks and Queues', 'Linked Lists', 'Trees']
  },

  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Rathinam Global University',
      location: 'Coimbatore, Tamil Nadu, India',
      status: 'Currently Pursuing',
      grade: 'CGPA: 7.52/10',
      details: 'Focusing on core computer science subjects including Java programming, Data Structures & Algorithms (DSA), Database Management Systems (DBMS), Structured Query Language (SQL), Web Development, and Software Engineering methodologies.'
    },
    {
      degree: 'Higher Secondary (Class XII, CS–Maths)',
      institution: 'Kanchi Sri Sankara Academy MHSS',
      location: 'Tiruchendur, Tamil Nadu, India',
      status: 'Completed',
      grade: 'Marks: 75%',
      details: 'Core subjects focused on Computer Science, Mathematics, Physics, and Chemistry.'
    },
    {
      degree: 'Secondary School (Class X)',
      institution: 'Kanchi Sri Sankara Academy MHSS',
      location: 'Tiruchendur, Tamil Nadu, India',
      status: 'Completed',
      grade: 'Marks: 85%',
      details: 'General curriculum focusing on Science, Mathematics, and Social Sciences.'
    }
  ],

  certifications: [
    {
      title: 'Data Structures and Algorithms using Java',
      issuer: 'Infosys Springboard',
      date: 'Apr 2026'
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'AWS Training and Certification',
      date: 'Mar 2026'
    },
    {
      title: 'SQL Pro: AI-Powered Querying',
      issuer: 'Sunstone School of Technology',
      date: 'Apr 2026'
    },
    {
      title: 'Java (Basic)',
      issuer: 'HackerRank',
      date: 'Jul 2026'
    },
    {
      title: 'Career Edge – IT Primer',
      issuer: 'TCS iON, Tata Consultancy Services',
      date: 'Jan 2026'
    }
  ],

  currentlyLearning: [
    'Advanced Java Concepts',
    'Spring Boot & Microservices',
    'Spring Security & JWT',
    'RESTful API Development',
    'SQL & Database Optimization',
    'Docker & Containerization',
    'AWS EC2 & Cloud Deployment',
    'MERN Stack Development'
  ],

  projects: [
    {
      id: 'banking',
      name: 'Internet Banking Management System',
      shortDescription: 'A secure dual-portal (customer + admin) banking platform featuring ACID-compliant database transaction safety for accounts management and fund transfers.',
      description: 'The Internet Banking Management System is a full-stack, secure web application designed to handle critical banking operations. The backend is built using Spring Boot, PostgreSQL, and Hibernate, and is secured using Spring Security and stateless JWT authentication with custom request filters. The frontend is built on React.js.',
      problemSolved: 'In financial systems, concurrent debit and credit operations are prone to race conditions and inconsistent states if database writes fail mid-process. The system solves this consistency issue by enforcing strict boundary controls during database updates.',
      solution: 'Engineered ACID-compliant fund transfers under concurrent loads using Spring\'s `@Transactional` annotation. If any part of the debit/credit process fails, the database automatically rolls back, preserving ledger consistency.',
      architecture: 'Spring Boot (REST APIs) -> Spring Security + JWT -> Hibernate / Spring Data JPA -> PostgreSQL Database. React.js client communicates with REST controllers.',
      keyFeatures: [
        'Architected a dual-portal (customer + admin) banking platform, isolating access through role-scoped endpoints',
        'Stateless authentication using Spring Security and JWT (jjwt-api 0.12.5) with custom validation filters',
        'Transaction-safe fund transfers using Spring\'s `@Transactional` annotation to ensure database integrity',
        'Enhanced account security with a two-factor OTP verification layer, automated email alerts, and in-app notifications',
        'Optimized transaction history retrieval with date-based sorting via custom JPA/Hibernate repositories'
      ],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Hibernate', 'React.js'],
      challenges: 'Managing concurrent transfers safely and preventing deadlocks during database updates, alongside verifying sufficient balance before transfer operations.',
      lessonsLearned: 'Mastered transaction boundary management in Spring Boot using @Transactional, and implemented stateless user authentication filters using jjwt-api.',
      githubUrl: 'https://github.com/EsakkiDurai5602/Internet_Banking_System',
      liveUrl: ''
    },
    {
      id: 'edkart',
      name: 'EdKart — Spring Boot E-Commerce Backend',
      shortDescription: 'A scalable full-stack e-commerce catalog featuring secure JWT authorization, product searches, and containerized deployment.',
      description: 'EdKart is a full-stack e-commerce project designed for catalog listing, product queries, and order workflows. The backend utilizes Spring Boot, Hibernate, and MySQL, secured by Spring Security and JWT, while containerization is handled via Docker for hosting on AWS EC2.',
      problemSolved: 'Relational database filters on large product tables often suffer from performance bottlenecks. EdKart addresses this by implementing JPA specifications for efficient query execution, alongside input validation to protect backend services from corrupted payloads.',
      solution: 'Developed dynamic product search utilities using Spring Data JPA Specifications. Integrated Spring Security filter chains and custom DTO objects, with Docker configurations to ease cloud deployment on Linux environments.',
      architecture: 'Spring Boot -> Spring Security & JWT -> Spring Data JPA / Hibernate -> MySQL DB. Serviced via AWS EC2 and containerized using Docker.',
      keyFeatures: [
        'Developed scalable REST APIs for an e-commerce platform using Spring Boot and MySQL',
        'Engineered dynamic product search with JPA Specifications supporting category, keyword, price, and rating filters',
        'Streamlined an end-to-end order management workflow with automated tax calculation and unique order tracking',
        'Secured APIs with Spring Boot Validation, DTOs, and centralized exception handling for reliable request processing',
        'Integrated Docker containerization and deployed the application to AWS EC2 (Linux) for production use'
      ],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'MySQL', 'REST APIs', 'Docker', 'AWS EC2'],
      challenges: 'Formulating dynamic search queries across several relational entities and automating Docker deployment tasks on AWS Linux servers.',
      lessonsLearned: 'Gained proficiency in Spring Data JPA specifications for dynamic filtering, Docker container building, and basic AWS EC2 hosting workflows.',
      githubUrl: 'https://github.com/EsakkiDurai5602/Springboot_Ecommerce_Project_Edkart',
      liveUrl: ''
    },
    {
      id: 'portfolio-gen',
      name: 'Portfolio Generator (MERN Stack)',
      shortDescription: 'A dynamic portfolio builder enabling developers to enter data and export custom, high-fidelity resume PDFs.',
      description: 'Portfolio Generator is a full-stack MERN application that provides developer profiles, dynamic builders, and client-side high-fidelity PDF exports using canvas mapping.',
      problemSolved: 'Writing HTML resumes manually requires significant styling adjustments. This application automates structured resume generation and exports them to print-ready sizes directly from the browser canvas.',
      solution: 'Created React builder forms which connect to Express/MongoDB backend. Implemented client-side PDF generation using html2canvas and jsPDF to compile the DOM representation into a clean PDF document.',
      architecture: 'React.js (Frontend) -> Express.js & Node.js (API Layer) -> MongoDB / Mongoose (NoSQL Storage). Session-based endpoints secured via JWT and bcrypt.',
      keyFeatures: [
        'Engineered a MERN portfolio builder enabling users to create, customize, and publish professional portfolios',
        'Secured session-based endpoints with JWT middleware and Bcrypt-encrypted credentials',
        'Designed a flexible Mongoose schema to model profiles and nested engagement data (likes, comments, replies)',
        'Implemented server-side view/download analytics and client-side PDF export using html2canvas and jsPDF'
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bcrypt.js', 'Mongoose', 'jsPDF', 'html2canvas'],
      challenges: 'Aligning HTML layout boundaries with the PDF canvas margins to prevent layout breaks in generated files.',
      lessonsLearned: 'Acquired deep knowledge of schema design for nested replies in MongoDB, password hashing using Bcrypt, and handling browser canvas layers.',
      githubUrl: 'https://github.com/EsakkiDurai5602/Portfolio_Generator_MERN_stack',
      liveUrl: ''
    },
    {
      id: 'booksky',
      name: 'BookSky React Application',
      shortDescription: 'A modular, component-based React bookstore frontend catalog highlighting component communication and responsive design.',
      description: 'BookSky is a client-side web application built using React and Vite, focusing on catalog querying, adding items dynamically, and UI responsiveness. It emphasizes modular component design and modern CSS practices.',
      problemSolved: 'Legacy frontend layouts often struggle with mobile responsiveness and duplicate code. BookSky is designed to showcase reusable React component structures and lightweight state management without redundant code.',
      solution: 'Structured the application into distinct atomic elements (Navbar, BookCard, AddBookModal, SearchBar). Styled with vanilla CSS grids and flexbox, ensuring seamless rendering across desktop, tablet, and mobile screens.',
      architecture: 'React.js SPA scaffolded with Vite. Internal component state and props transmission for books filtering and insertions.',
      keyFeatures: [
        'Component-based React design using modular JSX files',
        'Real-time book search and catalog filtering based on query matching',
        'Interactive modal to add books dynamically to the local rendering array',
        'Responsive layout adapting smoothly from 320px to wide desktop widths'
      ],
      technologies: ['React', 'JavaScript', 'Vite', 'CSS'],
      challenges: 'Maintaining consistent item grid alignment when book descriptions had varying lengths, solved by implementing flex column layouts.',
      lessonsLearned: 'Deepened knowledge of React state management, unidirectional data flow via props, and Vite configuration options.',
      githubUrl: 'https://github.com/EsakkiDurai5602/BookSky-React',
      liveUrl: ''
    },
    {
      id: 'smart-campus',
      name: 'Smart Campus Complaint Management System',
      shortDescription: 'A ticket tracking dashboard with SLA indicators, countdown timers, and analytical data visualization.',
      description: 'The Smart Campus Complaint Management System is an administrative tool to streamline tickets and maintenance issues on campus. It provides dashboard analytics for admins and live SLA trackers for campus operators.',
      problemSolved: 'Campus complaints are frequently delayed because there is no clear visibility into urgency or deadline parameters, leading to broken SLAs. This system includes explicit, real-time SLA trackers to ensure high-priority issues are resolved on time.',
      solution: 'Created a priority tracker that assigns custom countdown durations to incoming complaints. Visualized total campus tickets, resolved statuses, and department loading using Chart.js to help admins balance tickets.',
      architecture: 'Spring Boot Java Backend API -> React Dashboard Frontend -> Chart.js visualization. Styled with Bootstrap for uniform grid components.',
      keyFeatures: [
        'Interactive ticket management with status updates (Pending, In Progress, Resolved)',
        'SLA countdown indicators based on priority levels: High (48h), Medium (72h), Low (120h)',
        'Analytics dashboard displaying ticket volume and category breakdowns using Chart.js',
        'Responsive UI with clear action buttons for ticket sorting and assignment'
      ],
      technologies: ['Spring Boot', 'Java', 'React', 'Bootstrap', 'Chart.js', 'REST APIs', 'MySQL'],
      challenges: 'Calculating relative remaining time dynamically in React and displaying it as a real-time countdown without triggering excessive component re-renders.',
      lessonsLearned: 'Integrated dynamic charting libraries with React state, and understood how to design time-based data fields in relational schemas.',
      githubUrl: '',
      liveUrl: ''
    }
  ]
};
