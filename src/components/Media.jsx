function Media({ media }) {
  return (
    <li>
      <a href={media.link} target="_blank">
        {media.icon}
      </a>
    </li>
  );
}

export default Media;
