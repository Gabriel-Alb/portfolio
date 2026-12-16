import { projects } from "./projects";

const galleryItems = projects.map(
  ({ id, title, role, year, background, aboutImage }) => ({
    id: id.trim(),
    alt: title,
    role,
    year,
    background,
    image: aboutImage,
  }),
);

export const galleryRows = [galleryItems.slice(0, 4), galleryItems.slice(4)];

export const experiences = [
  {
    company: "Petrobras",
    role: "Full Stack Developer",
    period: "2024 – 2025",
    description:
      "I built Scala to help teams manage offshore platform operators. I also worked on MLOps, a hub that brings together AI tools for drilling analysis.",
  },
  {
    company: "Conectiva Telecom",
    role: "Design & Development",
    period: "2022 – 2024",
    description:
      "I designed the interface and developed the web experience for Conectiva Telecom.",
  },
  {
    company: "MALF",
    role: "Design & Development",
    period: "2021",
    description:
      "I worked on the design and full-stack development of MALF’s online store.",
  },
];

const pendingFeedback = {
  photo: null,
  name: "",
  role: "",
  company: "",
  testimonial: "",
  linkedin: null,
};

export const feedbacks = [
  {
    id: 1,
    name: "Alex Morgan",
    company: "Company A",
    avatar: "",
    date: "2026-03-03",
    quote:
      "Gabriel combines technical expertise with a strong attention to design. His ability to turn complex requirements into intuitive digital experiences makes him a valuable professional to work with.",
  },
  {
    id: 2,
    name: "Lucas Martin",
    company: "Company B",
    avatar: "",
    date: "2026-04-12",
    quote:
      "Excellent technical skills, clear communication and great attention to detail throughout the entire development process.",
  },
  {
    id: 3,
    name: "Julia Costa",
    company: "Company C",
    avatar: "",
    date: "2026-05-18",
    quote:
      "A dedicated professional who consistently delivers thoughtful, efficient and reliable solutions.",
  },
  {
    id: 4,
    name: "Daniel Miller",
    company: "Company D",
    avatar: "",
    date: "2026-06-24",
    quote:
      "Great collaboration, problem-solving skills and a genuine commitment to delivering high-quality work.",
  },
];
