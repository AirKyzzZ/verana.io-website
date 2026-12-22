const at = (radius: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(radius * Math.sin(a)).toFixed(1)} ${(-radius * Math.cos(a)).toFixed(1)}`;
};

export function polar(radius: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [Math.round(radius * Math.sin(a)), Math.round(-radius * Math.cos(a))];
}

const inset = (radius: number, joint: number) => (joint / radius) * (180 / Math.PI);

export function wedge(inner: number, outer: number, from: number, to: number, joint = 3) {
  const i = inset(inner, joint);
  const o = inset(outer, joint);
  return `M${at(inner, from + i)}L${at(outer, from + o)}A${outer} ${outer} 0 0 1 ${at(outer, to - o)}L${at(inner, to - i)}A${inner} ${inner} 0 0 0 ${at(inner, from + i)}Z`;
}

export function springer(
  inner: number,
  outer: number,
  from: number,
  drop: number,
  side: 1 | -1,
  joint = 3
) {
  const i = side * (from + inset(inner, joint));
  const o = side * (from + inset(outer, joint));
  const sweep = side === 1 ? 1 : 0;
  return `M${at(inner, i)}L${at(outer, o)}A${outer} ${outer} 0 0 ${sweep} ${side * outer} 0V${drop}H${side * inner}V0A${inner} ${inner} 0 0 ${1 - sweep} ${at(inner, i)}Z`;
}
