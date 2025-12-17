import SocialMedia from "./SocialMedia";
import LinkButton from "../ui/LinkButton";
import { CiLocationOn } from "react-icons/ci";
import { MdEmail } from "react-icons/md";
import { revealConfig } from "../hooks/RevealSection";
import { motion } from "framer-motion";

function Test() {
  return (
    <motion.section
      {...revealConfig()}
      className="border-b border-stone-900 py-28 max-xl:py-24 max-md:py-16"
    >
      <div className="container px-6 text-center max-sm:px-8">
        <h3 className="max-mob:text-xl mb-7 text-2xl font-semibold max-md:mb-4 max-sm:text-lg">
          Entre em contacto
        </h3>
        <p className="max-mob:text-sm mb-4 text-sm text-stone-200 max-md:text-xs">
          Se você está interessado em discutir um projecto, sinta-se à vontade
          para entrar em contacto comigo
        </p>
        <p className="mb-4 flex items-center justify-center gap-1 text-sm text-stone-200 max-md:text-xs">
          <CiLocationOn size={18} />
          <span>Luanda, Cazenga</span>
        </p>
        <div className="inline-block">
          <LinkButton href="mailto: isaacngufulu70@gmail.com">
            <MdEmail size={18} />
            <span>Contactar</span>
          </LinkButton>
        </div>
        <SocialMedia />
      </div>
    </motion.section>
  );
}

export default Test;
