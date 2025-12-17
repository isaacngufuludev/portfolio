export function revealConfig(direction = "up") {
  const directions = {
    up: { y: 100 },
    down: { y: -50 },
    left: { x: -50 },
    right: { x: 50 },
  };

  return {
    initial: { opacity: 0, ...directions[direction] },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
    viewport: { once: true, amount: 0.2 },
  };
}
