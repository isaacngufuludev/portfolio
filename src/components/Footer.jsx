function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="p-7 text-center text-sm text-stone-200 max-md:text-xs max-sm:text-sm">
      <p> &copy;{year} Isaac Ngufulu. Todos os direitos reservados</p>
    </footer>
  );
}

export default Footer;
