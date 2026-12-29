const u = (id: string) =>
  `https://images.unsplash.com/${id}?w=2000&q=90&auto=format&fit=crop`;

const a = u("photo-1767009951316-c3d2b63179ef");
const b = u("photo-1691865179028-1729b766a5cd");
const c = u("photo-1777457797327-571e21f193b0");
const d = u("photo-1704782476133-5863a05a90b1");

export const IMAGES = {
  editions: { titanium: a, obsidian: b, platinum: c } as Record<string, string>,
  macros: [a, b, c, d],
};
