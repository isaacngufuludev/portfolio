import { motion } from "framer-motion";

function Language({ language }) {
  return (
    <li className="">
      <div className="max-mob:h-2 max-mob:text-sm max-mob:mb-3 mb-2 flex items-center justify-between text-base max-md:mb-1 max-md:text-sm max-sm:mb-2 max-sm:h-1 max-sm:text-xs">
        <p>{language.name}</p>
        <p>{language.percentage}</p>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-600">
        <motion.span
          className="inline-block h-5 bg-indigo-950"
          initial={{ width: 0 }}
          whileInView={{ width: language.percentage, ease: "easeOut" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        ></motion.span>
      </div>
    </li>
  );
}

export default Language;
