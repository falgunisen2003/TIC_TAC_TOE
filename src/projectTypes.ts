export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
}

export const projects: Project[] = [
  {
    id: 2,
    title: "Adventure",
    description:
      "A responsive travel and adventure website showcasing destinations, events, and tours with an engaging user interface built using HTML and CSS.",
    image: "/image.png",
    tags: ["HTML5", "CSS3", "Responsive Design"],
    demoUrl: "https://your-demo-link.com",
  },
];
