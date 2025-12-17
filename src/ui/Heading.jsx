function Heading({ children, level = 1 }) {
  const Tag = `h${level}`;
  return <Tag>{children}</Tag>;
}

export default Heading;
