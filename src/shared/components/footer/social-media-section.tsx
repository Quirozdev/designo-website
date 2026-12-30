import FacebookIcon from "@/shared/icons/facebook-icon";
import InstagramIcon from "@/shared/icons/instagram-icon";
import PinterestIcon from "@/shared/icons/pintereset-icon";
import TwitterIcon from "@/shared/icons/twitter-icon";
import YoutubeIcon from "@/shared/icons/youtube-icon";
import Link from "next/link";

export default function SocialMediaSection() {
  const socialMedias = [
    {
      href: "https://facebook.com",
      icon: FacebookIcon,
    },
    {
      href: "https://youtube.com",
      icon: YoutubeIcon,
    },
    {
      href: "https://x.com",
      icon: TwitterIcon,
    },
    {
      href: "https://pinterest.com",
      icon: PinterestIcon,
    },
    {
      href: "https://instagram.com",
      icon: InstagramIcon,
    },
  ];

  return (
    <div className="flex items-center gap-x-4">
      {socialMedias.map((socialMedia) => {
        return (
          <Link key={socialMedia.href} href={socialMedia.href} target="_blank">
            <socialMedia.icon className="text-peach hover:text-light-peach" />
          </Link>
        );
      })}
    </div>
  );
}
