import ProjectCategory from "@/shared/components/project-categories/project-category";

export default function ProjectsCategoriesSection() {
  return (
    <section className="grid grid-cols-1 gap-y-6 px-6 md:px-10 xl:grid-cols-2 xl:grid-rows-2 xl:gap-x-6 xl:[&>*:first-child]:row-span-full">
      <ProjectCategory
        title="Web Design"
        href="/web-design"
        alt="Laptop in a desk"
        mobile={{
          src: "/images/home/mobile/image-web-design.jpg",
          width: 327,
          height: 250,
        }}
        tablet={{
          src: "/images/home/tablet/image-web-design.jpg",
          width: 689,
          height: 200,
        }}
        desktop={{
          src: "/images/home/desktop/image-web-design-large.jpg",
          width: 541,
          height: 640,
        }}
      />
      <ProjectCategory
        title="App Design"
        href="/app-design"
        alt="Cellphone turning on"
        mobile={{
          src: "/images/home/mobile/image-app-design.jpg",
          width: 327,
          height: 250,
        }}
        tablet={{
          src: "/images/home/tablet/image-app-design.jpg",
          width: 689,
          height: 200,
        }}
        desktop={{
          src: "/images/home/desktop/image-app-design.jpg",
          width: 541,
          height: 308,
        }}
      />
      <ProjectCategory
        title="Graphic Design"
        href="/graphic-design"
        alt="Strange painting"
        mobile={{
          src: "/images/home/mobile/image-graphic-design.jpg",
          width: 327,
          height: 250,
        }}
        tablet={{
          src: "/images/home/tablet/image-graphic-design.jpg",
          width: 689,
          height: 200,
        }}
        desktop={{
          src: "/images/home/desktop/image-graphic-design.jpg",
          width: 541,
          height: 308,
        }}
      />
    </section>
  );
}
