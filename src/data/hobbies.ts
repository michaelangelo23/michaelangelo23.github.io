export const categories = {
  repair: ['Hardware & Repair', 'Boards and laptops on the bench.'],
  builds: ['Electronics & Builds', 'Circuits I built, working or not.'],
  setups: ['PC Setups', 'Desks and machines I use.'],
  photography: ['Photography', 'Everything that is not a computer.'],
};
export type Category = keyof typeof categories;
export type Photo = {
  id: string; category: Category; imageUrl: string; alt: string; caption: string; width: number; height: number;
};
export const photos: Photo[] = [];
export const next = { category: 'repair' as Category, subject: 'Laptop motherboard bench diagnostics' };
