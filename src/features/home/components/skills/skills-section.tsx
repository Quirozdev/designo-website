import Skill from "@/features/home/components/skills/skill";

export default function SkillsSection() {
  return (
    <section className="flex flex-col gap-y-20 px-6 md:gap-y-8 md:px-10 xl:flex-row xl:gap-x-7.5">
      <Skill
        iconSrc="/images/home/desktop/illustration-passionate.svg"
        alt="Someone painting in a tablet with a cup of coffee"
        title="Passionate"
        description="Each project starts with an in-depth brand research to ensure we only create products that serve a purpose. We merge art, design, and technology into exciting new solutions."
      />
      <Skill
        iconSrc="/images/home/desktop/illustration-resourceful.svg"
        alt="Someone painting in a tablet with a drink"
        title="Resourceful"
        description="Everything that we do has a strategic purpose. We use an agile approach in all of our projects and value customer collaboration. It guarantees superior results that fulfill our clients’ needs."
      />
      <Skill
        iconSrc="/images/home/desktop/illustration-friendly.svg"
        alt="A woman and a man holding a window with a big share icon"
        title="Friendly"
        description=" We are a group of enthusiastic folks who know how to put people first. Our success depends on our customers, and we strive to give them the best experience a company can provide."
      />
    </section>
  );
}
