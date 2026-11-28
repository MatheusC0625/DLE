import type { AttributeDef, Character, Hint, Theme } from "../types";

export type GenshinCharacter = Character & {
  element: string;
  weapon: string;
  nation: string;
  rarity: "4★" | "5★";
  bodyType: string;
};

export const genshinAttributes: AttributeDef<GenshinCharacter>[] = [
  { key: "element", label: "Elemento", type: "exact" },
  { key: "weapon", label: "Arma", type: "exact" },
  { key: "nation", label: "Nação", type: "exact" },
  { key: "rarity", label: "Raridade", type: "exact" },
  { key: "bodyType", label: "Tipo", type: "exact" },
];

const genshinCharactersRaw: GenshinCharacter[] = [
  // Mondstadt
  { id: "diluc", name: "Diluc", element: "Pyro", weapon: "Espadão", nation: "Mondstadt", rarity: "5★", bodyType: "Homem" },
  { id: "kaeya", name: "Kaeya", element: "Cryo", weapon: "Espada", nation: "Mondstadt", rarity: "4★", bodyType: "Homem" },
  { id: "jean", name: "Jean", element: "Anemo", weapon: "Espada", nation: "Mondstadt", rarity: "5★", bodyType: "Mulher" },
  { id: "lisa", name: "Lisa", element: "Electro", weapon: "Catalisador", nation: "Mondstadt", rarity: "4★", bodyType: "Mulher" },
  { id: "barbara", name: "Barbara", element: "Hydro", weapon: "Catalisador", nation: "Mondstadt", rarity: "4★", bodyType: "Garota" },
  { id: "amber", name: "Amber", element: "Pyro", weapon: "Arco", nation: "Mondstadt", rarity: "4★", bodyType: "Garota" },
  { id: "venti", name: "Venti", element: "Anemo", weapon: "Arco", nation: "Mondstadt", rarity: "5★", bodyType: "Garoto" },
  { id: "klee", name: "Klee", element: "Pyro", weapon: "Catalisador", nation: "Mondstadt", rarity: "5★", bodyType: "Garota" },
  { id: "fischl", name: "Fischl", element: "Electro", weapon: "Arco", nation: "Mondstadt", rarity: "4★", bodyType: "Garota" },
  { id: "bennett", name: "Bennett", element: "Pyro", weapon: "Espada", nation: "Mondstadt", rarity: "4★", bodyType: "Garoto" },
  { id: "noelle", name: "Noelle", element: "Geo", weapon: "Espadão", nation: "Mondstadt", rarity: "4★", bodyType: "Mulher" },
  { id: "albedo", name: "Albedo", element: "Geo", weapon: "Espada", nation: "Mondstadt", rarity: "5★", bodyType: "Homem" },
  { id: "mona", name: "Mona", element: "Hydro", weapon: "Catalisador", nation: "Mondstadt", rarity: "5★", bodyType: "Mulher" },
  { id: "diona", name: "Diona", element: "Cryo", weapon: "Arco", nation: "Mondstadt", rarity: "4★", bodyType: "Garota" },
  { id: "rosaria", name: "Rosaria", element: "Cryo", weapon: "Lança", nation: "Mondstadt", rarity: "4★", bodyType: "Mulher" },
  { id: "eula", name: "Eula", element: "Cryo", weapon: "Espadão", nation: "Mondstadt", rarity: "5★", bodyType: "Mulher" },
  { id: "sucrose", name: "Sucrose", element: "Anemo", weapon: "Catalisador", nation: "Mondstadt", rarity: "4★", bodyType: "Garota" },
  { id: "mika", name: "Mika", element: "Cryo", weapon: "Lança", nation: "Mondstadt", rarity: "4★", bodyType: "Garoto" },
  { id: "razor", name: "Razor", element: "Electro", weapon: "Espadão", nation: "Mondstadt", rarity: "4★", bodyType: "Homem" },

  // Liyue
  { id: "xiangling", name: "Xiangling", element: "Pyro", weapon: "Lança", nation: "Liyue", rarity: "4★", bodyType: "Garota" },
  { id: "chongyun", name: "Chongyun", element: "Cryo", weapon: "Espadão", nation: "Liyue", rarity: "4★", bodyType: "Garoto" },
  { id: "xingqiu", name: "Xingqiu", element: "Hydro", weapon: "Espada", nation: "Liyue", rarity: "4★", bodyType: "Garoto" },
  { id: "beidou", name: "Beidou", element: "Electro", weapon: "Espadão", nation: "Liyue", rarity: "4★", bodyType: "Mulher" },
  { id: "ningguang", name: "Ningguang", element: "Geo", weapon: "Catalisador", nation: "Liyue", rarity: "4★", bodyType: "Mulher" },
  { id: "xiao", name: "Xiao", element: "Anemo", weapon: "Lança", nation: "Liyue", rarity: "5★", bodyType: "Garoto" },
  { id: "zhongli", name: "Zhongli", element: "Geo", weapon: "Lança", nation: "Liyue", rarity: "5★", bodyType: "Homem" },
  { id: "keqing", name: "Keqing", element: "Electro", weapon: "Espada", nation: "Liyue", rarity: "5★", bodyType: "Mulher" },
  { id: "yanfei", name: "Yanfei", element: "Pyro", weapon: "Catalisador", nation: "Liyue", rarity: "4★", bodyType: "Garota" },
  { id: "hu-tao", name: "Hu Tao", element: "Pyro", weapon: "Lança", nation: "Liyue", rarity: "5★", bodyType: "Garota" },
  { id: "yun-jin", name: "Yun Jin", element: "Geo", weapon: "Lança", nation: "Liyue", rarity: "4★", bodyType: "Mulher" },
  { id: "shenhe", name: "Shenhe", element: "Cryo", weapon: "Lança", nation: "Liyue", rarity: "5★", bodyType: "Mulher" },
  { id: "yelan", name: "Yelan", element: "Hydro", weapon: "Arco", nation: "Liyue", rarity: "5★", bodyType: "Mulher" },
  { id: "ganyu", name: "Ganyu", element: "Cryo", weapon: "Arco", nation: "Liyue", rarity: "5★", bodyType: "Mulher" },
  { id: "qiqi", name: "Qiqi", element: "Cryo", weapon: "Espada", nation: "Liyue", rarity: "5★", bodyType: "Garota" },
  { id: "yaoyao", name: "Yaoyao", element: "Dendro", weapon: "Lança", nation: "Liyue", rarity: "4★", bodyType: "Garota" },
  { id: "baizhu", name: "Baizhu", element: "Dendro", weapon: "Catalisador", nation: "Liyue", rarity: "5★", bodyType: "Homem" },
  { id: "xinyan", name: "Xinyan", element: "Pyro", weapon: "Espadão", nation: "Liyue", rarity: "4★", bodyType: "Mulher" },

  // Inazuma
  { id: "ayaka", name: "Kamisato Ayaka", element: "Cryo", weapon: "Espada", nation: "Inazuma", rarity: "5★", bodyType: "Mulher" },
  { id: "ayato", name: "Kamisato Ayato", element: "Hydro", weapon: "Espada", nation: "Inazuma", rarity: "5★", bodyType: "Homem" },
  { id: "yoimiya", name: "Yoimiya", element: "Pyro", weapon: "Arco", nation: "Inazuma", rarity: "5★", bodyType: "Mulher" },
  { id: "raiden-shogun", name: "Raiden Shogun", element: "Electro", weapon: "Lança", nation: "Inazuma", rarity: "5★", bodyType: "Mulher" },
  { id: "kujou-sara", name: "Kujou Sara", element: "Electro", weapon: "Arco", nation: "Inazuma", rarity: "4★", bodyType: "Mulher" },
  { id: "gorou", name: "Gorou", element: "Geo", weapon: "Arco", nation: "Inazuma", rarity: "4★", bodyType: "Garoto" },
  { id: "itto", name: "Arataki Itto", element: "Geo", weapon: "Espadão", nation: "Inazuma", rarity: "5★", bodyType: "Homem" },
  { id: "yae-miko", name: "Yae Miko", element: "Electro", weapon: "Catalisador", nation: "Inazuma", rarity: "5★", bodyType: "Mulher" },
  { id: "sayu", name: "Sayu", element: "Anemo", weapon: "Espadão", nation: "Inazuma", rarity: "4★", bodyType: "Garota" },
  { id: "kazuha", name: "Kaedehara Kazuha", element: "Anemo", weapon: "Espada", nation: "Inazuma", rarity: "5★", bodyType: "Homem" },
  { id: "kokomi", name: "Sangonomiya Kokomi", element: "Hydro", weapon: "Catalisador", nation: "Inazuma", rarity: "5★", bodyType: "Mulher" },
  { id: "shinobu", name: "Kuki Shinobu", element: "Electro", weapon: "Espada", nation: "Inazuma", rarity: "4★", bodyType: "Mulher" },
  { id: "heizou", name: "Shikanoin Heizou", element: "Anemo", weapon: "Catalisador", nation: "Inazuma", rarity: "4★", bodyType: "Garoto" },
  { id: "thoma", name: "Thoma", element: "Pyro", weapon: "Lança", nation: "Inazuma", rarity: "4★", bodyType: "Homem" },

  // Sumeru
  { id: "tighnari", name: "Tighnari", element: "Dendro", weapon: "Arco", nation: "Sumeru", rarity: "5★", bodyType: "Garoto" },
  { id: "collei", name: "Collei", element: "Dendro", weapon: "Arco", nation: "Sumeru", rarity: "4★", bodyType: "Garota" },
  { id: "nahida", name: "Nahida", element: "Dendro", weapon: "Catalisador", nation: "Sumeru", rarity: "5★", bodyType: "Garota" },
  { id: "cyno", name: "Cyno", element: "Electro", weapon: "Lança", nation: "Sumeru", rarity: "5★", bodyType: "Homem" },
  { id: "candace", name: "Candace", element: "Hydro", weapon: "Lança", nation: "Sumeru", rarity: "4★", bodyType: "Mulher" },
  { id: "nilou", name: "Nilou", element: "Hydro", weapon: "Espada", nation: "Sumeru", rarity: "5★", bodyType: "Mulher" },
  { id: "dehya", name: "Dehya", element: "Pyro", weapon: "Espadão", nation: "Sumeru", rarity: "5★", bodyType: "Mulher" },
  { id: "alhaitham", name: "Alhaitham", element: "Dendro", weapon: "Espada", nation: "Sumeru", rarity: "5★", bodyType: "Homem" },
  { id: "kaveh", name: "Kaveh", element: "Dendro", weapon: "Espadão", nation: "Sumeru", rarity: "4★", bodyType: "Homem" },
  { id: "wanderer", name: "Wanderer", element: "Anemo", weapon: "Catalisador", nation: "Sumeru", rarity: "5★", bodyType: "Garoto" },
  { id: "faruzan", name: "Faruzan", element: "Anemo", weapon: "Arco", nation: "Sumeru", rarity: "4★", bodyType: "Mulher" },
  { id: "layla", name: "Layla", element: "Cryo", weapon: "Espada", nation: "Sumeru", rarity: "4★", bodyType: "Garota" },
  { id: "sethos", name: "Sethos", element: "Electro", weapon: "Arco", nation: "Sumeru", rarity: "4★", bodyType: "Garoto" },

  // Fontaine
  { id: "lyney", name: "Lyney", element: "Pyro", weapon: "Arco", nation: "Fontaine", rarity: "5★", bodyType: "Garoto" },
  { id: "lynette", name: "Lynette", element: "Anemo", weapon: "Espada", nation: "Fontaine", rarity: "4★", bodyType: "Garota" },
  { id: "freminet", name: "Freminet", element: "Cryo", weapon: "Espadão", nation: "Fontaine", rarity: "4★", bodyType: "Garoto" },
  { id: "neuvillette", name: "Neuvillette", element: "Hydro", weapon: "Catalisador", nation: "Fontaine", rarity: "5★", bodyType: "Homem" },
  { id: "wriothesley", name: "Wriothesley", element: "Cryo", weapon: "Espadão", nation: "Fontaine", rarity: "5★", bodyType: "Homem" },
  { id: "furina", name: "Furina", element: "Hydro", weapon: "Espada", nation: "Fontaine", rarity: "5★", bodyType: "Mulher" },
  { id: "charlotte", name: "Charlotte", element: "Cryo", weapon: "Catalisador", nation: "Fontaine", rarity: "4★", bodyType: "Mulher" },
  { id: "navia", name: "Navia", element: "Geo", weapon: "Espadão", nation: "Fontaine", rarity: "5★", bodyType: "Mulher" },
  { id: "chevreuse", name: "Chevreuse", element: "Pyro", weapon: "Lança", nation: "Fontaine", rarity: "4★", bodyType: "Mulher" },
  { id: "sigewinne", name: "Sigewinne", element: "Hydro", weapon: "Arco", nation: "Fontaine", rarity: "5★", bodyType: "Garota" },
  { id: "clorinde", name: "Clorinde", element: "Electro", weapon: "Espada", nation: "Fontaine", rarity: "5★", bodyType: "Mulher" },

  // Snezhnaya (Fatui Harbingers etc.)
  { id: "tartaglia", name: "Tartaglia (Childe)", element: "Hydro", weapon: "Arco", nation: "Snezhnaya", rarity: "5★", bodyType: "Homem" },
];

export const genshinCharacters: GenshinCharacter[] = genshinCharactersRaw.map((c) => ({
  ...c,
  portrait: `/characters/genshin/${c.id}.jpg`,
}));

export const genshinHints: Hint[] = [];

export const genshinTheme: Theme = {
  id: "genshin",
  title: "Genshin Impact",
  subtitle: "Adivinhe o personagem jogável de Genshin Impact",
  accent: "#0ea5e9",
  background: "/backgrounds/genshin.jpg",
  characters: genshinCharacters,
  attributes: genshinAttributes,
  hints: genshinHints,
};
