export const GRAVITY_EARTH = 9.81;

export function pendulumPeriod(lengthM: number, gravity = GRAVITY_EARTH): number {
  if (!Number.isFinite(lengthM) || lengthM <= 0) throw new RangeError("Length must be positive.");
  if (!Number.isFinite(gravity) || gravity <= 0) throw new RangeError("Gravity must be positive.");
  return 2 * Math.PI * Math.sqrt(lengthM / gravity);
}

export function pendulumAngleAtTime(
  timeSeconds: number, lengthM: number, initialAngleRad: number, gravity = GRAVITY_EARTH
): number {
  const omega = Math.sqrt(gravity / lengthM);
  return initialAngleRad * Math.cos(omega * timeSeconds);
}

export interface ProjectileState { x: number; y: number; vx: number; vy: number; }
export function projectileAtTime(
  timeSeconds: number, speed: number, angleDeg: number, gravity = GRAVITY_EARTH
): ProjectileState {
  const angle = angleDeg * Math.PI / 180;
  const vx = speed * Math.cos(angle);
  const vy = speed * Math.sin(angle);
  return { x: vx * timeSeconds, y: vy * timeSeconds - 0.5 * gravity * timeSeconds ** 2, vx, vy: vy - gravity * timeSeconds };
}

export function projectileFlightTime(speed: number, angleDeg: number, gravity = GRAVITY_EARTH): number {
  return 2 * speed * Math.sin(angleDeg * Math.PI / 180) / gravity;
}

export function projectileRange(speed: number, angleDeg: number, gravity = GRAVITY_EARTH): number {
  return speed ** 2 * Math.sin(2 * angleDeg * Math.PI / 180) / gravity;
}