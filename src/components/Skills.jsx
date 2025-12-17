// import "../queries.css";
import Heading from "../ui/Heading";
import Language from "./Language";
import { motion } from "framer-motion";
import { revealConfig } from "../hooks/RevealSection";

const data = [
  {
    name: "React JS",
    percentage: "70%",
  },
  {
    name: "JavaScript",
    percentage: "80%",
  },
  {
    name: "HTML",
    percentage: "90%",
  },
  {
    name: "Tailwind",
    percentage: "70%",
  },
  {
    name: "CSS",
    percentage: "85%",
  },
  {
    name: "Figma",
    percentage: "60%",
  },
  {
    name: "Design Responsivo",
    percentage: "80%",
  },
  {
    name: "UI/UX Design",
    percentage: "75%",
  },
];

function Skills() {
  return (
    <motion.section
      {...revealConfig()}
      className="border-b border-stone-900 py-28 max-xl:py-24 max-md:py-16"
    >
      <div className="container">
        <h2 className="max-mob:text-2xl max-mob:mb-9 mb-9 text-center text-4xl font-bold max-lg:text-3xl max-md:text-2xl max-sm:mb-7 max-sm:text-xl">
          Minhas Habilidades
        </h2>
        <ul className="max-mob:gap-8 max-mob:grid-cols-1 max-mob:px-16 grid grid-cols-2 items-center gap-x-10 gap-y-7 px-44 max-xl:px-36 max-lg:gap-x-8 max-lg:gap-y-6 max-lg:px-20 max-md:gap-5 max-md:px-14 max-sm:gap-x-6 max-sm:gap-y-5 max-sm:px-8">
          {data.map((language) => (
            <Language language={language} key={language.name} />
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

export default Skills;
