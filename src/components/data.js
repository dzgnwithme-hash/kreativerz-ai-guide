import {
  SparklesIcon,
  FilmIcon,
  LightBulbIcon,
  BookOpenIcon,
  StarIcon,
} from "@heroicons/react/24/solid";
import benefitImg from "../../Web Img2.png";

const benefits = {
  title: "Transform Your Creative Practice",
  desc: "Access one complete AI creative system with the five core benefits that empower modern creators, designers, and entrepreneurs.",
  image: benefitImg,
  imgAlt: "AI creative benefits overview",
  bullets: [
    {
      title: "Better AI Prompts",
      desc: "Learn how to write prompts that generate high-quality AI images.",
      icon: <SparklesIcon />,
    },
    {
      title: "Cinematic Visuals",
      desc: "Discover how to create stunning and professional-looking visuals.",
      icon: <FilmIcon />,
    },
    {
      title: "Faster Creative Workflow",
      desc: "Generate ideas and images more efficiently using AI tools.",
      icon: <LightBulbIcon />,
    },
    {
      title: "Beginner-Friendly Guidance",
      desc: "Understand AI image generation without confusion or overwhelm.",
      icon: <BookOpenIcon />,
    },
    {
      title: "Real Creative Advantage",
      desc: "Use AI to improve your content, designs, and creative projects.",
      icon: <StarIcon />,
    },
  ],
};

export { benefits };
