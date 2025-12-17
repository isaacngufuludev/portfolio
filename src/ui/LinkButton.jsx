import { scaleConfig } from "../hooks/scaleItem";
import { motion } from "framer-motion";

function LinkButton({ children, href }) {
  return (
    <motion.a
      className="max-mob:py-4 flex items-center justify-center gap-1 rounded-full bg-indigo-950 px-7 py-3 max-md:px-6 max-md:py-4 max-md:text-sm max-sm:px-5 max-sm:py-3"
      href={href}
      {...scaleConfig()}
    >
      {children}
    </motion.a>
  );
}

export default LinkButton;
