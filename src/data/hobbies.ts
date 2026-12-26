export const categories = {
  repair: 'Hardware and repair',
  builds: 'Electronics and builds',
  setups: 'PC setups',
  photography: 'Photography',
};
export type Category = keyof typeof categories;
export type Photo = {
  id: string; category: Category; imageUrl: string; alt: string; caption: string; width: number; height: number;
};
export const photos: Photo[] = [];
export const next = 'a laptop motherboard on the bench';
