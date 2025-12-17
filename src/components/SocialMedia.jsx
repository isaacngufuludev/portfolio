import { BsFacebook, BsInstagram, BsWhatsapp, BsGithub } from "react-icons/bs";
import Media from "./Media";

const medias = [
  { link: "https://github.com/isaacngufuludev", icon: <BsGithub size={30} /> },
  { link: "https://wa.me/244930886401", icon: <BsWhatsapp size={30} /> },
  {
    link: "https://web.facebook.com/isaac.ngufulu.756?locale=pt_BR",
    icon: <BsFacebook size={30} />,
  },
  {
    link: "https://instagram.com/isaacngufulu_",
    icon: <BsInstagram size={30} />,
  },
];

function SocialMedia() {
  return (
    <ul className="max-mob:mt-12 mt-10 flex items-center justify-center gap-7 max-lg:gap-6 max-md:mt-7 max-md:gap-4">
      {medias.map((media, i) => (
        <Media media={media} key={i} />
      ))}
    </ul>
  );
}

export default SocialMedia;
