import Image from "next/image";

interface Props {
  iconSrc: string;
  alt: string;
  title: string;
  description: string;
}

export default function Skill({ iconSrc, alt, title, description }: Props) {
  return (
    <article className="flex flex-col items-center gap-y-12 md:flex-row md:gap-x-12 xl:flex-col">
      <Image src={iconSrc} alt={alt} width={202} height={202} />
      <div className="flex flex-col gap-y-8 text-center md:gap-y-4 md:text-left xl:gap-y-8 xl:text-center">
        <h3 className="text-preset-3 text-dark-grey uppercase">{title}</h3>
        <p className="text-preset-4 text-dark-grey">{description}</p>
      </div>
    </article>
  );
}
