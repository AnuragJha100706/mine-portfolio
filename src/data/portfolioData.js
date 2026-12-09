// =============================================================================
// PORTFOLIO DATA — Populated from Anurag Kumar's Resume
// All personal info, splash texts, bio, education, experience, certifications,
// skills, projects, and social links are centralized here.
// =============================================================================

export const portfolioData = {
  // TODO: Update personal identity and location details here if needed
  profile: {
    name: 'ANURAG KUMAR',
    roleTitle: 'Full-Stack & AI/ML Developer',
    tagline: 'MCA Student (Chandigarh University) • BCA AI & ML • C++/OpenGL & Python Builder',
    location: 'Greater Noida, Uttar Pradesh / Chandigarh',
    email: 'Anuragkumarj2006@gmail.com',
    // Phone number intentionally omitted for privacy
    resumeUrl: './Anurag_Kumar_Resume.pdf', // TODO: Replace if hosting your PDF elsewhere
    summary:
      'Passionate Full-Stack & AI/ML Developer pursuing an MCA at Chandigarh University after completing a BCA in AI & ML (Galgotias University). Hands-on experience building multimodal AI workspaces, partitioned database repositories, C++/OpenGL 3D voxel engines, Python arcade games, and RESTful web apps.',
    summaryHtml:
      'Passionate <strong>Full-Stack &amp; AI/ML Developer</strong> pursuing an <strong>MCA at Chandigarh University</strong> after completing a <strong>BCA in AI &amp; ML (Galgotias University)</strong>. Hands-on experience building <strong>multimodal AI workspaces</strong>, partitioned database repositories, <strong>C++/OpenGL 3D voxel engines</strong>, Python arcade games, and RESTful web apps.',
    roleBadges: ['Full-Stack', 'AI / ML', '3D Graphics', 'Android'],
    rpgStats: [
      { label: 'Class', value: 'Full-Stack & AI/ML Dev' },
      { label: 'Current Quest', value: 'MCA @ Chandigarh Univ.' },
      { label: 'Status', value: 'Open to SWE / AI Roles' },
    ],
  },

  // TODO: Customize or add yellow Minecraft splash texts shown on the Hero banner
  splashTexts: [
    'Now with 100% less bugs!',
    'Built a C++ OpenGL voxel engine!',
    'Multimodal AI & Full-Stack!',
    'A* Pathfinding powered!',
    'Partitioned SQLite speed!',
    'MCA @ Chandigarh University!',
  ],

  // TODO: Replace or extend social/external link URLs
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/AnuragJha100706',
      url: 'https://github.com/AnuragJha100706',
      icon: 'pickaxe',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/anurag-kumar-a10923327',
      url: 'https://www.linkedin.com/in/anurag-kumar-a10923327',
      icon: 'enderPearl',
    },
    {
      id: 'resume',
      label: 'Resume PDF',
      handle: 'Download CV (PDF)',
      url: './Anurag_Kumar_Resume.pdf',
      download: 'Anurag_Kumar_Resume.pdf',
      icon: 'book',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'Anuragkumarj2006@gmail.com',
      url: 'mailto:Anuragkumarj2006@gmail.com',
      icon: 'quill',
    },
  ],

  // TODO: Add or update Education milestones (3 degrees for clean right-column alignment)
  milestones: [
    {
      type: 'Education',
      period: '2026 – Present',
      title: 'Master of Computer Applications (MCA - General)',
      institution: 'Chandigarh University, Punjab',
      description:
        'Advancing systems architecture, scalable full-stack engineering, and applied machine learning.',
      badge: 'LV. MCA',
    },
    {
      type: 'Education',
      period: 'Graduated 2026',
      title: 'Bachelor of Computer Applications (BCA - AI & ML)',
      institution: 'Galgotias University, Greater Noida, Uttar Pradesh',
      description:
        'Specialized in Artificial Intelligence, Machine Learning, data structures, databases, and graphics/game development.',
      badge: 'AI & ML',
    },
    {
      type: 'Education',
      period: '2023',
      title: 'Senior Secondary (Class XII)',
      institution: 'Bihar School Examination Board (BSEB)',
      description: 'Completed senior secondary foundation in science and mathematics.',
      badge: 'CLASS XII',
    },
  ],

  // Featured Simulation Banner (rendered at top of Certifications & Simulations)
  featuredSimulation: {
    badge: 'FORAGE SIMULATION • AUG 2025',
    title: 'Electronic Arts (EA) — Software Engineering Virtual Experience',
    subtitle: 'EA Sports College Football • Forage',
    icon: 'anvil',
    description:
      'Proposed and authored technical feature specifications for EA Sports College Football; designed object-oriented C++ class diagrams and header files, optimizing data structures and resolving codebase bugs.',
  },

  // TODO: Update or add certifications
  certifications: [
    {
      name: 'IBM Machine Learning with Python',
      icon: 'enchantedBook',
      detail: 'Supervised & Unsupervised Learning, Regression, Classification, and Model Evaluation',
    },
    {
      name: 'CCNA: Introduction to Networks',
      icon: 'compass',
      detail: 'Network Architecture, IP Addressing, Ethernet, and Cisco Routing/Switching Fundamentals',
    },
    {
      name: 'Java Full Stack Development',
      icon: 'ironPickaxe',
      detail: 'Core Java, Object-Oriented Design, Backend APIs, and Relational Database Integration',
    },
    {
      name: 'Python Full Stack Developer',
      icon: 'diamondPickaxe',
      detail: 'Flask Web Architecture, RESTful Routing, Frontend Integration, and CRUD Systems',
    },
    {
      name: 'Ethical Hacking',
      icon: 'ironSword',
      detail: 'Vulnerability Assessment, Network Security Principles, and Penetration Testing Fundamentals',
    },
    {
      name: 'NPTEL Entrepreneurship (73%)',
      icon: 'emerald',
      detail: 'Venture Ideation, Business Model Canvas, and Product Strategy',
    },
  ],

  // Inventory categories for the Crafting Filter Bar
  skillCategories: [
    { id: 'all', label: 'All Items', icon: 'craftingTable' },
    { id: 'Languages', label: 'Languages', icon: 'ironIngot' },
    { id: 'Frameworks', label: 'Frameworks', icon: 'redstone' },
    { id: 'Tools', label: 'Tools', icon: 'anvil' },
    { id: 'AI/ML', label: 'AI/ML', icon: 'enchantedBook' },
  ],

  // TODO: Adjust enchantment levels or add new technical skills
  skills: [
    // --- Languages ---
    {
      name: 'Python',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Efficiency V',
      icon: 'diamondSword',
      summary: 'Primary language for AI/ML pipelines, Flask backends, Pygame engines, and automation.',
    },
    {
      name: 'C++',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Sharpness V',
      icon: 'netheritePickaxe',
      summary: 'Used for 3D OpenGL voxel engines, OOP class architectures, and EA Forage header specs.',
    },
    {
      name: 'Java',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Protection IV',
      icon: 'ironIngot',
      summary: 'Core Java OOP, backend integration, and native Android application development.',
    },
    {
      name: 'C',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Unbreaking III',
      icon: 'ironSword',
      summary: 'Low-level systems fundamentals, memory models, and foundational algorithms.',
    },
    {
      name: 'TypeScript',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Power IV',
      icon: 'emerald',
      summary: 'Type-safe frontend and Node.js application architecture.',
    },
    {
      name: 'JavaScript (ES6+)',
      slotLabel: 'JavaScript',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Quick Charge III',
      icon: 'goldIngot',
      summary: 'Interactive web UIs, client-side analytics predictors, and asynchronous API workflows.',
    },
    {
      name: 'SQL',
      category: 'Languages',
      resumeGroup: 'Languages',
      enchantment: 'Fortune III',
      icon: 'goldPickaxe',
      summary: 'Relational schema design, partitioned indexing, and optimized analytical queries.',
    },
    {
      name: 'HTML5',
      category: 'Languages',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Feather Falling IV',
      icon: 'book',
      summary: 'Semantic document structure, accessible markup, and canvas graphics.',
    },
    {
      name: 'CSS3',
      category: 'Languages',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Silk Touch',
      icon: 'dye',
      summary: 'Responsive grids, glassmorphic and pixel-art design systems, and animations.',
    },
    {
      name: 'XML',
      category: 'Languages',
      resumeGroup: 'Databases & Mobile',
      enchantment: 'Unbreaking II',
      icon: 'map',
      summary: 'Structured Android Studio UI layouts and resource configurations.',
    },

    // --- Frameworks (Web, Graphics, Game Dev & Mobile) ---
    {
      name: 'Flask',
      category: 'Frameworks',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Looting III',
      icon: 'potion',
      summary: 'Python RESTful routing, backend CRUD APIs, and full-stack web services.',
    },
    {
      name: 'React',
      category: 'Frameworks',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Channeling',
      icon: 'redstone',
      summary: 'Component-driven responsive frontends and stateful interactive dashboards.',
    },
    {
      name: 'Node.js',
      category: 'Frameworks',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Swift Sneak III',
      icon: 'slimeBall',
      summary: 'JavaScript runtime for backend services and REST API endpoints.',
    },
    {
      name: 'OpenGL',
      category: 'Frameworks',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Flame',
      icon: 'diamond',
      summary: '3D voxel chunk mesh rendering, perspective cameras, face culling, and texture atlases.',
    },
    {
      name: 'Pygame',
      category: 'Frameworks',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Punch II',
      icon: 'diamondPickaxe',
      summary: 'High-FPS 2D arcade game loops, input handling, and real-time path visualizations.',
    },
    {
      name: 'PyQt6',
      category: 'Frameworks',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Efficiency IV',
      icon: 'craftingTable',
      summary: 'Desktop GUI launchers and multi-mode arcade game interfaces.',
    },
    {
      name: 'Tkinter',
      category: 'Frameworks',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Efficiency III',
      icon: 'woodPickaxe',
      summary: 'Custom interactive level editor and desktop utilities in Python.',
    },
    {
      name: 'Unreal Engine 5 (UE5)',
      slotLabel: 'Unreal Engine 5',
      category: 'Frameworks',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Frost Walker II',
      icon: 'netherStar',
      summary: 'Real-time 3D environments, C++ gameplay foundations, and scene workflows.',
    },
    {
      name: 'Unity',
      category: 'Frameworks',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Depth Strider III',
      icon: 'enderEye',
      summary: 'Cross-platform 2D/3D game prototyping and interactive mechanics.',
    },
    {
      name: 'Android (Java/Kotlin)',
      slotLabel: 'Android',
      category: 'Frameworks',
      resumeGroup: 'Databases & Mobile',
      enchantment: 'Soul Speed III',
      icon: 'chest',
      summary: 'Native mobile app development with activity lifecycles and offline persistence.',
    },
    {
      name: 'REST APIs',
      category: 'Frameworks',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Riptide III',
      icon: 'redstoneTorch',
      summary: 'Clean resource endpoints connecting frontend apps, databases, and AI pipelines.',
    },

    // --- Tools (Databases, Core CS & Dev Tools) ---
    {
      name: 'SQLite (Partitioned)',
      slotLabel: 'SQLite',
      category: 'Tools',
      resumeGroup: 'Databases & Mobile',
      enchantment: 'Silk Touch',
      icon: 'enderChest',
      summary: 'Partitioned local storage architectures for high-speed indexing and offline mobile apps.',
    },
    {
      name: 'MongoDB',
      category: 'Tools',
      resumeGroup: 'Databases & Mobile',
      enchantment: 'Fortune III',
      icon: 'barrel',
      summary: 'Document-oriented NoSQL storage for flexible application schemas.',
    },
    {
      name: 'MySQL',
      category: 'Tools',
      resumeGroup: 'Databases & Mobile',
      enchantment: 'Unbreaking III',
      icon: 'chest',
      summary: 'Relational database modeling, joins, and backend CRUD integration.',
    },
    {
      name: 'DSA (A*, Kruskal, Prim, DFS)',
      slotLabel: 'DSA',
      category: 'Tools',
      resumeGroup: 'Core & Tools',
      enchantment: 'Sweeping Edge III',
      icon: 'compass',
      summary: 'Graph pathfinding, procedural maze generation, and algorithmic problem-solving.',
    },
    {
      name: 'OOP',
      category: 'Tools',
      resumeGroup: 'Core & Tools',
      enchantment: 'Protection IV',
      icon: 'anvil',
      summary: 'Modular class hierarchies, interfaces, and C++/Java software architecture.',
    },
    {
      name: 'Git & GitHub',
      category: 'Tools',
      resumeGroup: 'Core & Tools',
      enchantment: 'Mending',
      icon: 'enchantedPickaxe',
      summary: 'Version control, branching workflows, and collaborative open-source repositories.',
    },
    {
      name: 'VS Code',
      category: 'Tools',
      resumeGroup: 'Core & Tools',
      enchantment: 'Efficiency V',
      icon: 'quill',
      summary: 'Primary IDE for Python, C++, JS/TS, and multi-project debugging.',
    },
    {
      name: 'Android Studio',
      category: 'Tools',
      resumeGroup: 'Databases & Mobile',
      enchantment: 'Unbreaking III',
      icon: 'ironPickaxe',
      summary: 'Native Android IDE, layout inspector, emulator testing, and APK builds.',
    },
    {
      name: 'Blender',
      category: 'Tools',
      resumeGroup: 'Graphics & Game Dev',
      enchantment: 'Efficiency IV',
      icon: 'brickBlock',
      summary: '3D modeling, UV texturing, and asset preparation for engines.',
    },

    // --- AI/ML ---
    {
      name: 'Multimodal AI Pipelines',
      slotLabel: 'Multimodal AI',
      category: 'AI/ML',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Mending',
      icon: 'enchantedBook',
      summary: 'Processing text prompts, web URLs, PDFs, and camera captures with source verification.',
    },
    {
      name: 'Predictive Modeling',
      slotLabel: 'Predictive ML',
      category: 'AI/ML',
      resumeGroup: 'Web & AI/ML',
      enchantment: 'Respiration III',
      icon: 'enchantedBook',
      summary: 'Forecasting academic performance trends from study metrics, attendance, and scores.',
    },
    {
      name: 'Supervised & Unsupervised ML',
      slotLabel: 'Supervised ML',
      category: 'AI/ML',
      resumeGroup: 'Certifications (IBM)',
      enchantment: 'Infinity',
      icon: 'enchantedBook',
      summary: 'Regression, classification, clustering, and rigorous model evaluation.',
    },
    {
      name: 'A* Pathfinding AI',
      slotLabel: 'A* Pathfinding',
      category: 'AI/ML',
      resumeGroup: 'Core & Tools',
      enchantment: 'Depth Strider III',
      icon: 'compass',
      summary: 'Real-time heuristic search for autonomous enemy pursuit and maze solving.',
    },
  ],

  // 7 Projects from Resume: 1 Featured Ender Chest banner + 3x2 grid of 6 chests
  projects: [
    {
      id: 'cavegame',
      featured: true, // Renders as the top Ender Chest banner card
      title: 'Cavegame',
      subtitle: '3D Voxel Engine (Early-Minecraft Inspired)',
      chestType: 'ender',
      badge: 'FEATURED VOXEL ENGINE',
      techStack: ['C++', 'OpenGL'],
      summary:
        'An early-Minecraft inspired 3D voxel sandbox engine built from scratch in C++ and OpenGL with chunk meshing and first-person exploration.',
      highlights: [
        'Developed an early-Minecraft inspired 3D voxel sandbox engine from scratch using C++ and OpenGL.',
        'Implemented low-level 3D chunk and block mesh rendering, custom perspective camera transformations, and first-person navigation controls.',
        'Optimized real-time rendering performance through face culling, texture atlas mapping, and frame-rate management.',
      ],
      repoUrl: 'https://github.com/AnuragJha100706/cavegame-early-minecraft',
      demoUrl: null, // TODO: Add live demo / video walkthrough URL if available
    },
    {
      id: 'omninote',
      featured: false,
      title: 'OmniNote',
      subtitle: 'Multimodal AI Study Workspace',
      chestType: 'diamond',
      badge: 'MULTIMODAL AI',
      techStack: ['Python', 'Multimodal AI', 'Web/PDF Parsing'],
      summary:
        'Multimodal AI workspace transforming prompts, web URLs, PDFs, and live camera captures into verified structured notes and active-recall flashcards.',
      highlights: [
        'Architected a multimodal AI study workspace that transforms text prompts, web URLs, PDF documents, and live camera captures into structured study notes.',
        'Engineered automated source verification pipelines to cross-check extracted facts and maintain citation accuracy across diverse input formats.',
        'Implemented interactive flashcard generation and active-recall study workflows to streamline academic research and revision.',
      ],
      repoUrl: 'https://github.com/AnuragJha100706/Notes-generator-Using-camera-or-prompt',
      demoUrl: null, // TODO: Add live demo URL if deployed
    },
    {
      id: 'grimvault',
      featured: false,
      title: 'GrimVault',
      subtitle: 'Advanced Engineering & Academic Repository',
      chestType: 'gold',
      badge: 'PARTITIONED DB',
      techStack: ['Python', 'Partitioned SQLite', 'Glassmorphic UI'],
      summary:
        'High-speed academic and engineering resource platform powered by a partitioned SQLite database architecture and glassmorphic UI.',
      highlights: [
        'Engineered an advanced academic and engineering repository platform utilizing a partitioned SQLite database architecture for high-speed indexing and retrieval.',
        'Designed a vibrant, responsive glassmorphic user interface supporting structured categorization, metadata tagging, and seamless document workflows.',
        'Optimized local query execution and storage partitioning to handle large collections of technical and academic resources efficiently.',
      ],
      // TODO: Replace with exact GrimVault GitHub repository slug
      repoUrl: 'https://github.com/AnuragJha100706?tab=repositories',
      demoUrl: null, // TODO: Add live demo URL if deployed
    },
    {
      id: 'cyberpunk-maze',
      featured: false,
      title: 'Cyberpunk Arcade Maze Engine',
      subtitle: 'Procedural Maze & A* Pathfinding Game',
      chestType: 'iron',
      badge: 'GRAPH ALGORITHMS',
      techStack: ['Python', 'Pygame', 'PyQt6', 'Tkinter', 'Graph Algorithms'],
      summary:
        'High-performance cyberpunk arcade game featuring 5 action modes, 4 procedural maze generators, a Tkinter level designer, and real-time A* AI.',
      highlights: [
        'Built a high-performance cyberpunk arcade maze game in Pure Pygame and PyQt6 featuring 5 distinct action modes and universal controller/keyboard support.',
        "Implemented 4 procedural maze generation algorithms (Kruskal's, Prim's, Wilson's, and Depth-First Search) alongside a custom Tkinter level designer.",
        'Integrated real-time A* pathfinding AI for dynamic enemy navigation, automated maze solving, and path visualization.',
      ],
      // TODO: Replace with exact Cyberpunk Arcade Maze Engine GitHub repository slug
      repoUrl: 'https://github.com/AnuragJha100706?tab=repositories',
      demoUrl: null, // TODO: Add live demo / showcase URL if available
    },
    {
      id: 'recipe-recommendation',
      featured: false,
      title: 'Recipe Recommendation System v2',
      subtitle: 'Intelligent Ingredient & Diet Matcher',
      chestType: 'wood',
      badge: 'FULL-STACK WEB',
      techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
      summary:
        'Intelligent recipe discovery platform matching user-provided ingredients and dietary filters to curated recipes with nutritional breakdowns.',
      highlights: [
        'Developed an upgraded intelligent recipe finder and recommendation web platform that matches user-input ingredients and dietary filters to curated recipes.',
        'Built an interactive frontend interface with dynamic search filtering, nutritional breakdowns, and step-by-step preparation views.',
      ],
      repoUrl: 'https://github.com/AnuragJha100706/recipe_recommandation_system-v2',
      demoUrl: null, // TODO: Add live demo URL if deployed
    },
    {
      id: 'student-predictor',
      featured: false,
      title: 'Student Performance Predictor',
      subtitle: 'Academic Predictive Analytics Tool',
      chestType: 'wood',
      badge: 'PREDICTIVE ML',
      techStack: ['JavaScript', 'Predictive Analytics', 'HTML5/CSS3'],
      summary:
        'Interactive analytics tool forecasting student outcomes from study metrics, attendance, and past scores with instant visual feedback.',
      highlights: [
        'Built an interactive academic performance prediction tool that analyzes student study metrics, attendance, and past scores to forecast outcomes.',
        'Designed clean data input workflows and real-time visual feedback to help identify at-risk students and optimize study strategies.',
      ],
      repoUrl: 'https://github.com/AnuragJha100706/Student-Performance-Predictor',
      demoUrl: null, // TODO: Add live demo URL if deployed
    },
    {
      id: 'book-bank',
      featured: false,
      title: 'Book Bank',
      subtitle: 'Offline Digital Library Android App',
      chestType: 'iron',
      badge: 'ANDROID APP',
      techStack: ['Java', 'Android Studio', 'XML', 'SQLite'],
      summary:
        'Native Android library application with authentication, categorized browsing, offline book downloads, and persistent SQLite reading progress.',
      highlights: [
        'Developed an Android application with user authentication, categorized book browsing, and real-time reading progress tracking.',
        'Integrated offline book download functionality and managed persistent local storage using SQLite and Android activity lifecycles.',
      ],
      // TODO: Replace with exact Book Bank GitHub repository slug
      repoUrl: 'https://github.com/AnuragJha100706?tab=repositories',
      demoUrl: null, // TODO: Add APK release or demo link if available
    },
  ],

  // Easter egg fun fact & reward revealed in #projects
  easterEgg: {
    title: 'Secret Deepslate Ore Found!',
    funFact:
      'Fun Fact: Before building this Minecraft-inspired web portfolio, I engineered Cavegame from scratch in C++ & OpenGL — complete with 3D chunk meshing, face culling, and a custom texture atlas!',
    ctaLabel: 'Download Resume PDF',
    resumeUrl: './Anurag_Kumar_Resume.pdf',
  },
};
