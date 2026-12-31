export interface Skill {
  id: string;
  name: string;
  code: string;
  description: string;
  steps: string[];
}

export interface QuizOption {
  text: string;
  skill: string;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export const skills: Skill[] = [
  {
    id: "web",
    name: "Web Development",
    code: "WEB",
    description: "Build websites using HTML, CSS and JavaScript.",
    steps: [
      "Learn HTML basics",
      "Learn CSS and webpage styling",
      "Understand JavaScript basics",
      "Build a personal portfolio website",
      "Create a complete website project",
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    code: "AI / ML",
    description: "Explore artificial intelligence, Python and data.",
    steps: [
      "Learn Python programming",
      "Understand basic mathematics and statistics",
      "Learn NumPy and Pandas",
      "Understand machine learning algorithms",
      "Build a simple prediction project",
    ],
  },
  {
    id: "design",
    name: "UI/UX Design",
    code: "UI / UX",
    description: "Design beautiful and user-friendly experiences.",
    steps: [
      "Understand UI and UX fundamentals",
      "Learn colour theory and typography",
      "Explore Figma basics",
      "Create website wireframes",
      "Design a complete app interface",
    ],
  },
  {
    id: "data",
    name: "Data Analytics",
    code: "DATA",
    description: "Understand data and discover useful insights.",
    steps: [
      "Learn spreadsheet basics",
      "Learn basic statistics",
      "Understand SQL",
      "Explore Python for data analysis",
      "Create a data visualization project",
    ],
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    code: "MKTG",
    description: "Learn social media, content and online marketing.",
    steps: [
      "Understand digital marketing basics",
      "Learn social media marketing",
      "Explore content creation",
      "Understand SEO fundamentals",
      "Create a digital marketing campaign",
    ],
  },
  {
    id: "communication",
    name: "Communication Skills",
    code: "COMM",
    description: "Improve speaking, writing and presentation skills.",
    steps: [
      "Practice active listening",
      "Improve spoken communication",
      "Practice professional writing",
      "Learn presentation techniques",
      "Deliver a short presentation",
    ],
  },
];

export const questions: QuizQuestion[] = [
  {
    question: "What type of activity interests you most?",
    options: [
      { text: "Coding and building things", skill: "web" },
      { text: "Exploring technology and AI", skill: "ai" },
      { text: "Drawing and designing", skill: "design" },
      { text: "Working with numbers and data", skill: "data" },
      { text: "Creating content", skill: "marketing" },
      { text: "Talking with people", skill: "communication" },
    ],
  },
  {
    question: "Which activity would you enjoy doing?",
    options: [
      { text: "Creating a website", skill: "web" },
      { text: "Building an intelligent system", skill: "ai" },
      { text: "Designing an attractive poster", skill: "design" },
      { text: "Finding patterns in information", skill: "data" },
      { text: "Managing a social media page", skill: "marketing" },
      { text: "Giving a presentation", skill: "communication" },
    ],
  },
  {
    question: "Which subject interests you most?",
    options: [
      { text: "Programming and computers", skill: "web" },
      { text: "Mathematics and intelligent systems", skill: "ai" },
      { text: "Art and creativity", skill: "design" },
      { text: "Statistics and analysis", skill: "data" },
      { text: "Media and business", skill: "marketing" },
      { text: "Languages and communication", skill: "communication" },
    ],
  },
  {
    question: "How do you prefer to solve problems?",
    options: [
      { text: "Using code and logic", skill: "web" },
      { text: "Experimenting with technology", skill: "ai" },
      { text: "Thinking creatively", skill: "design" },
      { text: "Studying facts and numbers", skill: "data" },
      { text: "Understanding people and trends", skill: "marketing" },
      { text: "Discussing and sharing ideas", skill: "communication" },
    ],
  },
  {
    question: "What would you like to create?",
    options: [
      { text: "A website or online platform", skill: "web" },
      { text: "An AI-based project", skill: "ai" },
      { text: "A beautiful digital design", skill: "design" },
      { text: "A data report or dashboard", skill: "data" },
      { text: "A creative online campaign", skill: "marketing" },
      { text: "A presentation or speech", skill: "communication" },
    ],
  },
  {
    question: "What is your main learning goal?",
    options: [
      { text: "Become a web developer", skill: "web" },
      { text: "Explore AI and machine learning", skill: "ai" },
      { text: "Become a designer", skill: "design" },
      { text: "Work with data", skill: "data" },
      { text: "Work in digital marketing", skill: "marketing" },
      { text: "Improve professional skills", skill: "communication" },
    ],
  },
];

export function getLearningPathUrl(id: string): string {
  return `/learning-path?skill=${encodeURIComponent(id)}`;
}
