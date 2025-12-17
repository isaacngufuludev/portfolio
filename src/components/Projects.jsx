import { revealConfig } from "../hooks/RevealSection";
import ProjectItem from "./ProjectItem";
import { motion } from "framer-motion";

const data = [
  {
    name: "Clark Master",
    description:
      "Clark Master é um desenvolvedor web apaixonado por criar experiências digitais modernas, funcionais e visualmente envolventes. Especializado em front-end e design responsivo, transforma ideias em interfaces intuitivas.",
    img: "/Clark.png",
  },
  {
    name: "Finance Flow",
    description:
      "O Finance Flow é um aplicativo voltado para o controle financeiro pessoal, ajudando o usuário a gerenciar suas despesas, acompanhar entradas e saídas e manter o equilíbrio do orçamento.",
    img: "/Finance_Flow.png",
  },
  {
    name: "Urban Closet",
    description:
      "O Urban Coset é um e-commerce de moda voltado para quem busca estilo, conforto e autenticidade no dia a dia urbano. Com uma curadoria moderna de roupas e acessórios.",
    img: "/Urban_Closet.png",
  },
  {
    name: "ToDo List APP",
    description:
      "To-Do List é uma aplicação leve e prática para gerenciar tarefas do dia a dia. Com uma interface minimalista e intuitiva, permite adicionar, marcar como concluídas e remover tarefas com facilidade.",
    img: "/todo-list.png",
  },
];

function Projects() {
  return (
    <motion.section
      {...revealConfig()}
      className="border-b border-stone-900 py-28 max-xl:py-24 max-md:py-16"
    >
      <div className="container">
        <h2 className="max-mob:text-2xl max-mob:mb-9 mb-9 text-center text-4xl font-bold max-lg:text-3xl max-md:text-2xl max-sm:mb-7 max-sm:text-xl">
          Meus Projectos
        </h2>
        <ul className="max-mob:grid-cols-1 max-mob:gap-8 max-mob:px-16 grid grid-cols-2 gap-x-10 gap-y-7 px-44 max-xl:px-36 max-lg:gap-x-8 max-lg:gap-y-6 max-lg:px-20 max-md:gap-5 max-md:px-14 max-sm:px-8">
          {data.map((project) => (
            <ProjectItem project={project} key={project.name} />
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

export default Projects;
