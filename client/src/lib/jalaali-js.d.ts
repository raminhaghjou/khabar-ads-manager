declare module 'jalaali-js' {
  export function gy2jd(gy: number, gm: number, gd: number): [number, number, number];
  export function jd2gy(jy: number, jm: number, jd: number): [number, number, number];
  export function isLeapJalaaliYear(jy: number): boolean;
  export function isLeapGregorianYear(gy: number): boolean;
}
