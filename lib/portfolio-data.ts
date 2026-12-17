export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  image: string;
  summary: string;
  problem: string;
  implementation: string[];
  stack: string[];
  kind: "builder" | "chat" | "music" | "commerce" | "food" | "community" | "network";
  accent: string;
  availableLinks?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "banao",
    number: "01",
    name: "Banão",
    category: "Generative AI · Full-stack",
    image: "/projects/banao.png",
    summary: "From a natural-language prompt to a running React experience, with an isolated sandbox for each iteration.",
    problem: "Turning an idea into a working page can require frontend code, environment setup, and repeated manual previews.",
    implementation: [
      "An LLM translates a natural-language prompt into React code.",
      "Each generated app runs in an isolated Kubernetes pod with a live preview for subsequent edits.",
      "Separate services handle authentication, AI orchestration, notifications, and sandbox execution.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "LLMs", "Docker", "Kubernetes", "Skaffold"],
    availableLinks: [{ label: "GitHub", href: "https://github.com/deepanshu855/banao" }],
    kind: "builder",
    accent: "#88f0dc",
  },
  {
    id: "veritasai",
    number: "02",
    name: "VeritasAI",
    category: "Generative AI · Full-stack",
    image: "/projects/veritasai.png",
    summary: "Source-grounded answers with web search, persistent conversations, and secure real-time messaging.",
    problem: "AI chat needs current, traceable context, and conversations should remain available between sessions.",
    implementation: [
      "LangChain connects Tavily web search to Mistral AI so answers can cite current sources.",
      "Socket.IO delivers messages in real time, and MongoDB keeps conversations available between sessions.",
      "JWT authentication includes email verification and password reset.",
    ],
    stack: ["React.js", "Redux Toolkit", "Node.js", "MongoDB", "Socket.IO", "LangChain", "Mistral AI", "Tavily"],
    availableLinks: [
      { label: "GitHub", href: "https://github.com/deepanshu855/VeritasAI" },
      { label: "Live", href: "https://veritasai-v214.onrender.com/" },
    ],
    kind: "chat",
    accent: "#97a5ff",
  },
  {
    id: "moodify",
    number: "03",
    name: "Moodify",
    category: "Full-stack · AI & Music",
    image: "/projects/moodify.png",
    summary: "Real-time facial-expression detection shapes a personal, mood-based music recommendation feed.",
    problem: "Music discovery can miss what a listener feels like in the moment.",
    implementation: [
      "Google MediaPipe Face Landmarker detects facial expressions in real time.",
      "The recommendation engine uses the detected mood, REST APIs, and MongoDB to curate a music feed.",
      "JWT authentication keeps each listener’s saved preferences tied to their account.",
    ],
    stack: ["React.js", "Node.js", "MongoDB", "Google MediaPipe", "JWT", "REST APIs"],
    availableLinks: [
      { label: "GitHub", href: "https://github.com/deepanshu855/moodify" },
      { label: "Live", href: "https://moodify-etat.onrender.com/" },
    ],
    kind: "music",
    accent: "#ffaf8a",
  },
  {
    id: "snitch",
    number: "04",
    name: "Snitch",
    category: "Full-stack · E-commerce",
    image: "/projects/snitch.png",
    summary: "A multi-seller marketplace with a cart, product variants, and Razorpay checkout.",
    problem: "Sellers need to list products with selectable variants, while buyers need a straightforward cart and payment flow.",
    implementation: [
      "Sellers can publish listings with multiple product variants.",
      "Buyers select a variant and add it to their cart before checking out through Razorpay.",
    ],
    stack: ["Node.js", "Express.js", "JWT", "Google OAuth", "React.js", "Redux", "Tailwind CSS", "Razorpay"],
    availableLinks: [{ label: "GitHub", href: "https://github.com/deepanshu855/Snitch" }],
    kind: "commerce",
    accent: "#f7d46f",
  },
  {
    id: "knit",
    number: "05",
    name: "K.N.I.T",
    category: "Distributed Systems · MERN",
    image: "",
    summary: "A LAN-only inference engine that distributes LLM layers across consumer devices and recovers when a worker drops.",
    problem: "Large language models can exceed the memory and compute capacity of a single consumer device.",
    implementation: [
      "I’m building the Node.js/Express control plane and React/Tailwind interface with Krishna.",
      "The coordinator tracks workers in memory using heartbeats and reassigns model layers when a device drops.",
      "A separate Python data plane processes tensors on the LAN. Generated output streams to the interface.",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "Socket.IO", "In-memory orchestration"],
    availableLinks: [{ label: "GitHub", href: "https://github.com/krishnasingh281/K.N.I.T" }],
    kind: "network",
    accent: "#88f0dc",
  },
];

export const skillGroups = [
  {
    title: "Generative AI",
    skills: ["LLM Integration", "LangChain", "LangGraph", "Mistral AI", "AI Agents", "RAG", "Prompt Engineering"],
  },
  {
    title: "Languages",
    skills: ["Java", "JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Redux Toolkit", "Context API", "Tailwind CSS", "Sass"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.IO (WebSockets)", "Redis", "Microservices"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["AWS (ECS, ECR, S3)", "Docker", "Docker Compose", "Kubernetes", "Skaffold", "CI/CD"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "Figma", "Warp"],
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures and Algorithms", "OOP", "System Design Basics", "Microservices Architecture"],
  },
];

export const links = {
  linkedin: "https://www.linkedin.com/in/deepanshu-sharma-661572323/",
  github: "https://github.com/deepanshu855/",
  leetcode: "https://leetcode.com/u/Deepanshu040/",
  email: "mailto:deepanshusharma040@gmail.com",
};

export const resumeFacts = [
  "Deepanshu Sharma is a final-year B.Tech Computer Science and Engineering student at SRM University, Sonipat (2023–2027), with a 9.25/10 CGPA.",
  "He is seeking GenAI engineering internships and placements as his first choice, followed by full-stack development roles. He also works in UI/UX design. His recent SGPAs are 9.68 and 9.72, and he was semester topper in each of those two semesters.",
  "His work includes Banão, an AI website builder using isolated Kubernetes sandbox pods; VeritasAI, a source-grounded AI chat application; and Moodify, an emotion-based music recommendation app.",
  "He has also built Snitch, a multi-vendor e-commerce website, and is building K.N.I.T., a LAN-only distributed LLM inference engine with an in-memory Node.js orchestration control plane and React interface.",
  "His skills include React, Next.js, TypeScript, Node.js, Express, MongoDB, MySQL, LangChain, LangGraph, Mistral AI, RAG, AI agents, Docker, Kubernetes, AWS, and Figma.",
  "He was semester topper in the last two semesters, with SGPAs of 9.68 and 9.72. His Class XII score was 91.6% and Class X score was 91.2%.",
].join(" ");
