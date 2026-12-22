type Point = [x: number, y: number];

const at = (radius: number, angle: number): Point => [
  radius * Math.cos(angle),
  -radius * Math.sin(angle),
];

const print = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

export function stonePath(
  index: number,
  { total, inner, outer, joint = 0 }: { total: number; inner: number; outer: number; joint?: number }
) {
  const span = Math.PI / total;
  const from = (radius: number) => print(at(radius, Math.PI - index * span - joint / 2 / radius));
  const to = (radius: number) =>
    print(at(radius, Math.PI - (index + 1) * span + joint / 2 / radius));
  return [
    `M${from(inner)}L${from(outer)}`,
    `A${outer} ${outer} 0 0 1 ${to(outer)}`,
    `L${to(inner)}`,
    `A${inner} ${inner} 0 0 0 ${from(inner)}Z`,
  ].join("");
}
