import { scaleConfig } from "../hooks/scaleItem";
import { motion } from "framer-motion";

function ProjectItem({ project }) {
  return (
    <li className="rounded-2xl border border-stone-900">
      <div className="overflow-hidden rounded-t-2xl">
        <motion.img
          src={project.img}
          alt={project.name}
          {...scaleConfig(1.05, 0.3)}
        />
      </div>
      <h4 className="max-mob:text-sm max-mob:pl-4 max-mob:pt-4 pl-4 pt-4 font-semibold max-lg:pl-3 max-lg:pt-3 max-md:pl-2 max-md:pt-2 max-md:text-sm max-sm:pl-3 max-sm:pt-3 max-sm:text-xs">
        {project.name}
      </h4>
      <p className="max-mob:p-5 max-mob:text-sm max-mob:pt-3 p-4 pt-2 text-sm leading-5 text-stone-200 max-lg:p-3 max-md:p-2 max-md:pt-1 max-md:text-xs max-sm:p-3 max-sm:pt-3">
        {project.description}
      </p>
    </li>
  );
}

export default ProjectItem;
