import weatherSnap from "../assets/projects/weatherapp.png";
import todoSnap from "../assets/projects/todoapp.png";
import expenseSnap from "../assets/projects/expense-tracker-app.png";
import paragonColSnap from "../assets/projects/paragon-college.png";
import kovaSnap from "../assets/projects/kovamart.png";
import devPrintSnap from "../assets/projects/dev-print.png";

export const projects = [
  {
    id: "dev-print",
    title: "Dev-print",
    description:
      "GitHub profile finder using the GitHub API, with repos, top languages, and a chart. Shows API data presented as a dashboard.",
    image: devPrintSnap,
    tags: ["HTML", "CSS", "JavaScript", "React", "TailwindCSS", "API"],
    liveUrl: "",
    repoUrl: "https://github.com/Funexlite/dev-print",
  },
  {
    id: "todo-app",
    title: "To-Do App",
    description:
      "Add, complete and delete tasks, filter by status, and keep them saved between visits.",
    image: todoSnap, 
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    liveUrl: "",
    repoUrl: "https://github.com/Funexlite/todo-app",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description:
      "Log expenses, filter by month and category, and see spending in a chart.",
    image: expenseSnap,
    tags: ["React", "TypeScript", "Recharts", "Context"],
    liveUrl: "",
    repoUrl: "https://github.com/Funexlite/expense-tracker",
  },
  {
    id: "paragon-colleges",
    title: "Paragon Int'l College",
    description:
      "Optimized with lightweight caching, SSL secutrity, and mobile-first design",
    image: paragonColSnap,
    tags: ["HTML", "CSS", "JavaScript", "Wordpress"],
    liveUrl: "https://paragoncolleges.com",
    repoUrl: "",
  },
  {
    id: "kova-mart",
    title: "Kovamart",
    description:
      "A two-page online store built with React and TailwindCSS, and Products loaded from the Fake Store API",
    image: kovaSnap,
    tags: ["HTML", "CSS", "JavaScript", "React", "TailwindCSS", "API"],
    liveUrl: "",
    repoUrl: "https://github.com/Funexlite/kovamart",
  },
  {
    id: "weather-app",
    title: "Weather App",
    description:
      "Search any city and see current conditions. Handles loading, empty and error states, using little css.",
    image: weatherSnap,
    tags: ["HTML", "CSS", "JavaScript", "REST API"],
    liveUrl: "",
    repoUrl: "https://github.com/Funexlite/weather-app",
  },
];
