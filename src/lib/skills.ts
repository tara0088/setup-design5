// Skill extraction logic for Placement Readiness Platform

export interface SkillCategory {
  name: string;
  skills: string[];
  keywords: Record<string, string[]>; // skill -> array of keywords to match
}

export interface ExtractedSkills {
  categories: Record<string, string[]>;
  allSkills: string[];
  categoriesDetected: string[];
}

// Skill definitions with keywords for matching
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Core CS",
    skills: ["DSA", "OOP", "DBMS", "OS", "Networks"],
    keywords: {
      "DSA": ["dsa", "data structures", "algorithms", "data structure", "algorithm", "sorting", "searching", "tree", "graph", "dynamic programming", "dp"],
      "OOP": ["oop", "object oriented", "object-oriented", "encapsulation", "inheritance", "polymorphism", "abstraction", "class", "object"],
      "DBMS": ["dbms", "database management", "normalization", "acid", "transaction", "concurrency"],
      "OS": ["os", "operating system", "process", "thread", "scheduling", "memory management", "deadlock", "semaphore"],
      "Networks": ["networks", "networking", "tcp/ip", "http", "https", "dns", "load balancing", "cdn", "firewall"]
    }
  },
  {
    name: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Go"],
    keywords: {
      "Java": ["java", "spring", "springboot", "spring boot", "hibernate", "maven", "gradle"],
      "Python": ["python", "django", "flask", "fastapi", "pandas", "numpy", "pytorch", "tensorflow"],
      "JavaScript": ["javascript", "js", "es6", "es2020", "node.js", "nodejs"],
      "TypeScript": ["typescript", "ts"],
      "C": ["\bc\b", "c language"],
      "C++": ["c++", "cpp", "cplusplus"],
      "C#": ["c#", "csharp", "dotnet", ".net"],
      "Go": ["go", "golang"]
    }
  },
  {
    name: "Web",
    skills: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL"],
    keywords: {
      "React": ["react", "reactjs", "react.js", "jsx", "hooks", "redux", "context api"],
      "Next.js": ["next.js", "nextjs", "next"],
      "Node.js": ["node.js", "nodejs", "node"],
      "Express": ["express", "express.js", "expressjs"],
      "REST": ["rest", "restful", "rest api", "api design"],
      "GraphQL": ["graphql", "apollo", "gql"]
    }
  },
  {
    name: "Data",
    skills: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
    keywords: {
      "SQL": ["sql", "query", "join", "subquery", "stored procedure"],
      "MongoDB": ["mongodb", "mongo", "nosql", "document database"],
      "PostgreSQL": ["postgresql", "postgres"],
      "MySQL": ["mysql"],
      "Redis": ["redis", "caching", "cache", "in-memory"]
    }
  },
  {
    name: "Cloud/DevOps",
    skills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"],
    keywords: {
      "AWS": ["aws", "amazon web services", "ec2", "s3", "lambda", "rds", "cloudwatch"],
      "Azure": ["azure", "microsoft azure", "azure devops"],
      "GCP": ["gcp", "google cloud", "google cloud platform"],
      "Docker": ["docker", "container", "containerization", "dockerfile"],
      "Kubernetes": ["kubernetes", "k8s", "helm", "pod", "deployment"],
      "CI/CD": ["ci/cd", "cicd", "jenkins", "github actions", "gitlab ci", "pipeline", "automation"],
      "Linux": ["linux", "unix", "bash", "shell scripting", "ubuntu", "centos"]
    }
  },
  {
    name: "Testing",
    skills: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest"],
    keywords: {
      "Selenium": ["selenium", "webdriver"],
      "Cypress": ["cypress"],
      "Playwright": ["playwright"],
      "JUnit": ["junit", "unit testing"],
      "PyTest": ["pytest", "py.test"]
    }
  }
];

// Question templates based on skills
export const QUESTION_TEMPLATES: Record<string, string[]> = {
  "DSA": [
    "How would you optimize search in a sorted array?",
    "Explain the time and space complexity of quicksort vs mergesort.",
    "When would you use a hash table over a binary search tree?",
    "How do you detect a cycle in a linked list?",
    "Explain dynamic programming with a real example."
  ],
  "OOP": [
    "Explain the four pillars of OOP with examples.",
    "What is the difference between abstraction and encapsulation?",
    "When would you use composition over inheritance?",
    "Explain polymorphism and give a real-world example."
  ],
  "DBMS": [
    "Explain ACID properties and why they matter.",
    "What is database normalization and when to denormalize?",
    "How would you handle concurrent transactions?",
    "Explain indexing strategies for large datasets."
  ],
  "OS": [
    "Explain the difference between process and thread.",
    "How does virtual memory work?",
    "Describe different CPU scheduling algorithms.",
    "What is a deadlock and how can it be prevented?"
  ],
  "Networks": [
    "Explain the TCP 3-way handshake.",
    "What is the difference between HTTP and HTTPS?",
    "How does DNS resolution work?",
    "Explain load balancing strategies."
  ],
  "Java": [
    "Explain Java memory model and garbage collection.",
    "What is the difference between String, StringBuilder, and StringBuffer?",
    "Explain the concept of Java Streams.",
    "What are checked vs unchecked exceptions?"
  ],
  "Python": [
    "Explain Python's GIL and its implications.",
    "What are decorators and how do they work?",
    "Explain list comprehensions vs generator expressions.",
    "How does Python handle memory management?"
  ],
  "JavaScript": [
    "Explain closures in JavaScript with an example.",
    "What is the event loop and how does it work?",
    "Explain the difference between var, let, and const.",
    "What are promises and async/await?"
  ],
  "TypeScript": [
    "What are the benefits of TypeScript over JavaScript?",
    "Explain generics in TypeScript with an example.",
    "What is the difference between interface and type?",
    "How do you handle null and undefined in TypeScript?"
  ],
  "C++": [
    "Explain the difference between stack and heap memory.",
    "What are smart pointers and why use them?",
    "Explain virtual functions and vtables.",
    "What is RAII and why is it important?"
  ],
  "React": [
    "Explain the virtual DOM and how React uses it.",
    "What are React hooks and how do they work?",
    "Explain state management options in React.",
    "How do you optimize React application performance?"
  ],
  "Next.js": [
    "Explain SSR vs SSG vs CSR in Next.js.",
    "What are server components and when to use them?",
    "How does Next.js handle routing?",
    "Explain the App Router vs Pages Router."
  ],
  "Node.js": [
    "How does Node.js handle asynchronous operations?",
    "Explain the event-driven architecture of Node.js.",
    "What is the difference between require and import?",
    "How do you handle errors in async Node.js code?"
  ],
  "SQL": [
    "Explain indexing and when it helps performance.",
    "What is the difference between INNER JOIN and LEFT JOIN?",
    "How would you optimize a slow-running query?",
    "Explain transactions and isolation levels."
  ],
  "MongoDB": [
    "When would you choose MongoDB over SQL databases?",
    "Explain sharding in MongoDB.",
    "How does MongoDB handle schema validation?",
    "What are aggregation pipelines?"
  ],
  "AWS": [
    "Explain the difference between S3 and EBS.",
    "What is auto-scaling and how does it work?",
    "Explain AWS Lambda and its use cases.",
    "How do you secure resources in AWS?"
  ],
  "Docker": [
    "Explain the difference between Docker image and container.",
    "How do you optimize Docker image size?",
    "What is a multi-stage Docker build?",
    "Explain Docker networking modes."
  ],
  "Kubernetes": [
    "Explain Kubernetes architecture (master and worker nodes).",
    "What is a pod and why is it the smallest deployable unit?",
    "Explain services and ingress in Kubernetes.",
    "How do you handle configuration in Kubernetes?"
  ],
  "Linux": [
    "Explain the Linux file system hierarchy.",
    "How do you troubleshoot a slow application on Linux?",
    "What are inodes and how do they work?",
    "Explain process management commands."
  ],
  "Selenium": [
    "Explain the Selenium WebDriver architecture.",
    "How do you handle dynamic elements in Selenium?",
    "What is the Page Object Model and why use it?"
  ],
  "Cypress": [
    "How is Cypress different from Selenium?",
    "Explain Cypress commands and assertions.",
    "How do you handle API testing in Cypress?"
  ],
  "REST": [
    "What are RESTful API design principles?",
    "Explain HTTP methods and their proper usage.",
    "How do you version REST APIs?",
    "What is idempotency and why does it matter?"
  ],
  "GraphQL": [
    "How does GraphQL differ from REST?",
    "Explain queries, mutations, and subscriptions.",
    "How do you handle authentication in GraphQL?",
    "What is N+1 problem and how to solve it?"
  ]
};

// General questions for any interview
export const GENERAL_QUESTIONS = [
  "Tell me about yourself and your technical background.",
  "What is your strongest programming language and why?",
  "Describe a challenging project you worked on.",
  "How do you keep your technical skills up to date?",
  "Explain a complex technical concept to a non-technical person.",
  "How do you handle tight deadlines and pressure?",
  "Describe your approach to debugging a production issue.",
  "What are your career goals for the next 3-5 years?"
];

// Extract skills from JD text
export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const categories: Record<string, string[]> = {};
  const allSkills: string[] = [];
  const categoriesDetected: string[] = [];

  SKILL_CATEGORIES.forEach(category => {
    const detectedSkills: string[] = [];
    
    Object.entries(category.keywords).forEach(([skill, keywords]) => {
      const isMatch = keywords.some(keyword => {
        // Handle word boundaries for single letter keywords like "C"
        if (keyword.startsWith('\\b')) {
          const cleanKeyword = keyword.replace(/\\b/g, '');
          const regex = new RegExp(`\\b${cleanKeyword}\\b`, 'i');
          return regex.test(jdText);
        }
        return text.includes(keyword.toLowerCase());
      });
      
      if (isMatch) {
        detectedSkills.push(skill);
        allSkills.push(skill);
      }
    });

    if (detectedSkills.length > 0) {
      categories[category.name] = detectedSkills;
      categoriesDetected.push(category.name);
    }
  });

  // If no skills detected, show General fresher stack
  if (allSkills.length === 0) {
    categories["General Fresher Stack"] = ["DSA", "OOP", "SQL", "Problem Solving"];
    allSkills.push("DSA", "OOP", "SQL", "Problem Solving");
    categoriesDetected.push("General Fresher Stack");
  }

  return { categories, allSkills, categoriesDetected };
}

// Generate questions based on detected skills
export function generateQuestions(skills: string[]): string[] {
  const questions: string[] = [];
  const usedQuestions = new Set<string>();

  // Add skill-specific questions
  skills.forEach(skill => {
    const skillQuestions = QUESTION_TEMPLATES[skill];
    if (skillQuestions) {
      skillQuestions.forEach(q => {
        if (!usedQuestions.has(q)) {
          questions.push(q);
          usedQuestions.add(q);
        }
      });
    }
  });

  // Add general questions to fill up to 10
  let generalIndex = 0;
  while (questions.length < 10 && generalIndex < GENERAL_QUESTIONS.length) {
    const q = GENERAL_QUESTIONS[generalIndex];
    if (!usedQuestions.has(q)) {
      questions.push(q);
      usedQuestions.add(q);
    }
    generalIndex++;
  }

  return questions.slice(0, 10);
}

// Generate 7-day preparation plan
export function generatePlan(skills: string[], categories: string[]): Record<string, string[]> {
  const hasSkill = (skill: string) => skills.some(s => s.toLowerCase() === skill.toLowerCase());
  const hasCategory = (cat: string) => categories.some(c => c.toLowerCase().includes(cat.toLowerCase()));

  const plan: Record<string, string[]> = {
    "Day 1-2: Basics + Core CS": [
      "Review fundamental data structures: Arrays, Linked Lists, Stacks, Queues",
      "Study time and space complexity analysis (Big O notation)",
      hasCategory("Core CS") ? "Deep dive into OOP concepts with code examples" : "Learn basic OOP principles",
      hasSkill("OS") ? "Review process/thread management and scheduling" : "Understand basic OS concepts",
      "Practice 2-3 easy problems on arrays and strings"
    ],
    "Day 3-4: DSA + Coding Practice": [
      hasSkill("DSA") ? "Master sorting algorithms and binary search variations" : "Learn basic searching and sorting",
      "Practice tree and graph traversal algorithms (BFS, DFS)",
      "Solve 5-6 medium difficulty problems on your target platform",
      hasSkill("DBMS") ? "Review SQL joins, indexing, and query optimization" : "Learn basic SQL queries",
      "Implement 1-2 classic problems from scratch without hints"
    ],
    "Day 5: Project + Resume Alignment": [
      "Review your projects and prepare to explain architecture decisions",
      hasSkill("React") ? "Revise React hooks, state management, and component lifecycle" : "Review your primary framework/language",
      hasSkill("Node.js") ? "Practice explaining your backend architecture" : "Prepare project explanations",
      "Update resume to highlight skills mentioned in JD",
      "Prepare STAR format stories for behavioral questions"
    ],
    "Day 6: Mock Interview Questions": [
      "Practice explaining your code aloud while solving problems",
      "Do 2-3 mock technical interviews with a friend or use Pramp",
      "Review common system design basics (if applicable)",
      "Prepare answers for 'Why this company?' and 'Why this role?'",
      "Practice salary negotiation talking points"
    ],
    "Day 7: Revision + Weak Areas": [
      "Review mistakes from previous practice sessions",
      "Focus on weak areas identified during mock interviews",
      "Quick revision of all formulas and key concepts",
      "Prepare questions to ask the interviewer",
      "Get good rest and stay confident!"
    ]
  };

  // Adapt plan based on specific skills
  if (hasSkill("React") || hasSkill("Next.js")) {
    plan["Day 5: Project + Resume Alignment"].push("Practice React component optimization and state management patterns");
  }
  if (hasSkill("AWS") || hasSkill("Docker")) {
    plan["Day 6: Mock Interview Questions"].push("Review cloud architecture basics and deployment strategies");
  }
  if (hasSkill("SQL") || hasSkill("MongoDB")) {
    plan["Day 3-4: DSA + Coding Practice"].push("Practice database schema design and query optimization");
  }

  return plan;
}

// Generate round-wise checklist
export function generateChecklist(skills: string[], categories: string[]): Record<string, string[]> {
  const hasSkill = (skill: string) => skills.some(s => s.toLowerCase() === skill.toLowerCase());
  const hasCategory = (cat: string) => categories.some(c => c.toLowerCase().includes(cat.toLowerCase()));

  return {
    "Round 1: Aptitude / Basics": [
      "Practice quantitative aptitude (percentages, ratios, time-speed-distance)",
      "Review logical reasoning and pattern recognition",
      "Study verbal ability and reading comprehension",
      "Practice 10-15 aptitude problems daily",
      "Review basic grammar and sentence correction",
      "Take 2-3 full-length mock aptitude tests"
    ],
    "Round 2: DSA + Core CS": [
      hasSkill("DSA") ? "Master array, string, and linked list problems" : "Learn basic data structures",
      hasSkill("DSA") ? "Practice tree, graph, and dynamic programming" : "Focus on arrays and basic algorithms",
      hasSkill("OOP") ? "Revise OOP concepts with real-world examples" : "Understand basic OOP principles",
      hasSkill("DBMS") ? "Prepare SQL queries and database design questions" : "Learn basic SQL",
      "Be ready to write clean, optimized code on the spot",
      "Practice explaining your approach before coding",
      "Review time and space complexity for all solutions",
      "Prepare edge cases for every problem you practice"
    ],
    "Round 3: Tech Interview (Projects + Stack)": [
      "Prepare detailed explanation of 2-3 best projects",
      "Know the tech stack choices and alternatives considered",
      hasSkill("React") ? "Revise React lifecycle, hooks, and state management" : "Review your main framework",
      hasCategory("Languages") ? "Be ready to code in your preferred language" : "Practice coding in one language",
      "Prepare for system design basics (for experienced roles)",
      "Review resume thoroughly - everything is fair game",
      "Prepare answers about challenges faced and how you solved them",
      "Research the company's tech stack and products"
    ],
    "Round 4: Managerial / HR": [
      "Prepare STAR format answers for behavioral questions",
      "Research company culture, values, and recent news",
      "Prepare 'Tell me about yourself' pitch (2 minutes)",
      "Have questions ready to ask the interviewer",
      "Practice answers for 'Why this company?' and 'Why this role?'",
      "Prepare to discuss salary expectations",
      "Review your career goals and how this role fits",
      "Be ready to discuss strengths, weaknesses, and areas of improvement"
    ]
  };
}

// Calculate readiness score
export function calculateReadinessScore(
  extractedSkills: ExtractedSkills,
  company: string,
  role: string,
  jdLength: number
): number {
  let score = 35; // Base score

  // +5 per detected category (max 30)
  const categoryBonus = Math.min(extractedSkills.categoriesDetected.length * 5, 30);
  score += categoryBonus;

  // +10 if company name provided
  if (company && company.trim().length > 0) {
    score += 10;
  }

  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10;
  }

  // +10 if JD length > 800 chars
  if (jdLength > 800) {
    score += 10;
  }

  // Cap at 100
  return Math.min(score, 100);
}
