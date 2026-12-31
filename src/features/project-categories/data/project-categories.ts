import { ProjectCategory } from "@/features/project-categories/types/project-categories.types";

export const projectCategories: ProjectCategory[] = [
  {
    title: "Web Design",
    href: "/web-design",
    alt: "Laptop in a desk",
    mobile: {
      src: "/images/home/mobile/image-web-design.jpg",
      width: 327,
      height: 250,
    },
    tablet: {
      src: "/images/home/tablet/image-web-design.jpg",
      width: 689,
      height: 200,
    },
    desktop: {
      src: "/images/home/desktop/image-web-design-large.jpg",
      width: 541,
      height: 640,
    },
  },
  {
    title: "App Design",
    href: "/app-design",
    alt: "Cellphone turning on",
    mobile: {
      src: "/images/home/mobile/image-app-design.jpg",
      width: 327,
      height: 250,
    },
    tablet: {
      src: "/images/home/tablet/image-app-design.jpg",
      width: 689,
      height: 200,
    },
    desktop: {
      src: "/images/home/desktop/image-app-design.jpg",
      width: 541,
      height: 308,
    },
  },
  {
    title: "Graphic Design",
    href: "/graphic-design",
    alt: "Strange painting",
    mobile: {
      src: "/images/home/mobile/image-graphic-design.jpg",
      width: 327,
      height: 250,
    },
    tablet: {
      src: "/images/home/tablet/image-graphic-design.jpg",
      width: 689,
      height: 200,
    },
    desktop: {
      src: "/images/home/desktop/image-graphic-design.jpg",
      width: 541,
      height: 308,
    },
  },
];
