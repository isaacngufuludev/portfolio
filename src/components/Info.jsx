import { BiPhone } from "react-icons/bi";
import { motion } from "framer-motion";
import { scaleConfig } from "../hooks/scaleItem";
import LinkButton from "../ui/LinkButton";

function Info({ info }) {
  return (
    <li className="flex h-screen flex-col items-center justify-center gap-5 max-sm:gap-4">
      <h1 className="max-mob:text-4xl text-6xl font-bold max-lg:text-5xl max-md:text-4xl max-sm:text-3xl">
        {info.name}
      </h1>
      <p className="max-mob:text-lg text-xl font-semibold max-md:text-lg max-sm:text-base max-sm:font-medium">
        {info.area}
      </p>
      <LinkButton href="tel:+244930886401">
        <BiPhone size={20} />
        <span>Ligar agora</span>
      </LinkButton>
    </li>
  );
}

export default Info;
