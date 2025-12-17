import Info from "./Info";

const data = [
  {
    name: "Isaac Ngufulu",
    area: "Frontend Developer & UI/UX Designer",
  },
];

function Hero() {
  return (
    <div className="h-screen bg-[linear-gradient(to_right,rgba(0,0,0,0.75),rgba(0,0,0,0.75)),url('/hero-3.jpg')] bg-cover bg-center">
      <ul>
        {data.map((info, i) => (
          <Info info={info} key={i} />
        ))}
      </ul>
    </div>
  );
}

export default Hero;
