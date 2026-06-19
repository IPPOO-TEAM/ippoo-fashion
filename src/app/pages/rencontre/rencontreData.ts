/* ═══════════════════════════════════════════════════
   IPPOO Rencontre — Shared mock data
   ═══════════════════════════════════════════════════ */

export const accent = "#FF3366"; // Rouge passion Meetic
export const gold = "#E8A830";
export const deepBlue = "#1B2A4A";

export const kenteStripe = "repeating-linear-gradient(90deg, #D4523A 0px, #D4523A 3px, #E8A830 3px, #E8A830 6px, #1B2A4A 6px, #1B2A4A 9px, #C8923A 9px, #C8923A 12px)";
export const waxPattern = "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(212,82,58,0.04) 8px, rgba(212,82,58,0.04) 16px), repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(232,168,48,0.04) 8px, rgba(232,168,48,0.04) 16px)";

export interface Profile {
  id: number;
  name: string;
  age: number;
  city: string;
  country: string;
  image: string;
  style: string;
  compat: number;
  verified: boolean;
  online: boolean;
  bio: string;
  interests: string[];
  profession: string;
  lookingFor: string;
  photos: string[];
  height?: string;
  languages?: string[];
  education?: string;
  zodiac?: string;
}

export const mockProfiles: Profile[] = [
  {
    id: 1, name: "Aminata", age: 27, city: "Bamako", country: "Mali",
    image: "https://images.unsplash.com/photo-1770777353033-e32b07f31a6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBlbGVnYW50JTIwZ29sZCUyMGpld2VscnklMjBiZWF1dHl8ZW58MXx8fHwxNzc0MzExNTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Tresses, wax moderne", compat: 91, verified: true, online: true,
    bio: "Passionn&eacute;e de mode et de culture mandingue. J'aime les soir&eacute;es calmes et les conversations profondes.",
    interests: ["Mode africaine", "Cuisine", "Lecture", "Voyages"],
    profession: "Styliste", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1770777353033-e32b07f31a6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBlbGVnYW50JTIwZ29sZCUyMGpld2VscnklMjBiZWF1dHl8ZW58MXx8fHwxNzc0MzExNTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGNvbG9yZnVsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTYxODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 2, name: "Kwame", age: 33, city: "Accra", country: "Ghana",
    image: "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Chemise africaine, look chic", compat: 88, verified: true, online: false,
    bio: "Entrepreneur dans le tech &agrave; Accra. Fan de kente et de musique highlife. Je cherche quelqu'un d'authentique.",
    interests: ["Tech", "Musique", "Sport", "Entrepreneuriat"],
    profession: "Entrepreneur Tech", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 3, name: "Aissatou", age: 25, city: "Conakry", country: "Guin&eacute;e",
    image: "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Afro naturel, boho chic", compat: 95, verified: true, online: true,
    bio: "Artiste peintre et danseuse. Mon &eacute;nergie est solaire. Je cherche un partenaire cr&eacute;atif et bienveillant.",
    interests: ["Art", "Danse", "Nature", "Spiritualit&eacute;"],
    profession: "Artiste peintre", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767899326872-bea51cc32800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZWxlZ2FudCUyMGRyZXNzJTIwcGFydHklMjBuaWdodHxlbnwxfHx8fDE3NzQzMTYxOTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 4, name: "Ibrahim", age: 30, city: "Dakar", country: "S&eacute;n&eacute;gal",
    image: "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Boubou minimaliste", compat: 86, verified: true, online: true,
    bio: "M&eacute;decin &agrave; Dakar, passionn&eacute; de litt&eacute;rature et de cuisine s&eacute;n&eacute;galaise. Cherche une &acirc;me s&oelig;ur avec des valeurs fortes.",
    interests: ["Litt&eacute;rature", "Cuisine", "Yoga", "Cin&eacute;ma"],
    profession: "M&eacute;decin", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 5, name: "Nadia", age: 29, city: "Abidjan", country: "C&ocirc;te d'Ivoire",
    image: "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGNvbG9yZnVsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTYxODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Headwrap, wax moderne", compat: 92, verified: true, online: false,
    bio: "Journaliste et blogueuse mode &agrave; Abidjan. J'aime d&eacute;couvrir de nouveaux restaurants et voyager en Afrique.",
    interests: ["Mode", "Blogging", "Restaurants", "Voyages"],
    profession: "Journaliste", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGNvbG9yZnVsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTYxODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 6, name: "Moussa", age: 32, city: "Ouagadougou", country: "Burkina Faso",
    image: "https://images.unsplash.com/photo-1773932545962-1566371d30cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGRyZWFkbG9ja3MlMjBhcnRpc3RpYyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Dreadlocks, artistique", compat: 89, verified: true, online: true,
    bio: "Musicien et producteur. Ma vie tourne autour de la cr&eacute;ation. Je cherche quelqu'un qui vibre comme moi.",
    interests: ["Musique", "Production", "Cin&eacute;ma", "Basketball"],
    profession: "Musicien", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1773932545962-1566371d30cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGRyZWFkbG9ja3MlMjBhcnRpc3RpYyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 7, name: "Fatoumata", age: 26, city: "Abidjan", country: "C&ocirc;te d'Ivoire",
    image: "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0cmFkaXRpb25hbCUyMGjev2VscnklMjByZWdhbCUyMGdvbGRlbnxlbnwxfHx8fDE3NzQzMTYxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Bijoux traditionnels, regal", compat: 96, verified: true, online: true,
    bio: "Avocate le jour, passionn&eacute;e de yoga et de m&eacute;ditation le soir. Je crois aux belles &eacute;nergies.",
    interests: ["Yoga", "M&eacute;ditation", "Droit", "Voyages"],
    profession: "Avocate", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0cmFkaXRpb25hbCUyMGjev2VscnklMjByZWdhbCUyMGdvbGRlbnxlbnwxfHx8fDE3NzQzMTYxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767899326872-bea51cc32800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZWxlZ2FudCUyMGRyZXNzJTIwcGFydHklMjBuaWdodHxlbnwxfHx8fDE3NzQzMTYxOTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 8, name: "Oumar", age: 28, city: "Dakar", country: "S&eacute;n&eacute;gal",
    image: "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Tenue traditionnelle", compat: 84, verified: false, online: false,
    bio: "Architecte et amateur de design africain. Je construis des espaces, je cherche aussi &agrave; construire un lien fort.",
    interests: ["Architecture", "Design", "Photographie", "Sport"],
    profession: "Architecte", lookingFor: "Amiti&eacute;",
    photos: [
      "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 9, name: "Mariam", age: 24, city: "Lomé", country: "Togo",
    image: "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Natural hair, casual chic", compat: 90, verified: true, online: true,
    bio: "&Eacute;tudiante en marketing digital. J'adore la danse, le th&eacute;&acirc;tre et les march&eacute;s locaux.",
    interests: ["Marketing", "Danse", "Th&eacute;&acirc;tre", "Mode"],
    profession: "&Eacute;tudiante", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 10, name: "S&eacute;kou", age: 35, city: "Abidjan", country: "C&ocirc;te d'Ivoire",
    image: "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Costume, look business", compat: 82, verified: true, online: false,
    bio: "Directeur commercial. Homme de foi et de valeurs. Je cherche une compagne pour construire ensemble.",
    interests: ["Business", "Foi", "Football", "Famille"],
    profession: "Directeur commercial", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m82", languages: ["Fran&ccedil;ais", "Dioula"], education: "Master Commerce", zodiac: "Capricorne",
  },
  {
    id: 11, name: "Awa", age: 23, city: "Niamey", country: "Niger",
    image: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Wax color&eacute;, moderne", compat: 87, verified: true, online: true,
    bio: "Infirmi&egrave;re de jour, chanteuse le soir. J'aime les gens authentiques et les rires sinc&egrave;res.",
    interests: ["Musique", "Sant&eacute;", "Cuisine", "Danse"],
    profession: "Infirmi&egrave;re", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1639531167411-2fbab09f57f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwc21pbGV8ZW58MXx8fHwxNzc0MzIxNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m65", languages: ["Fran&ccedil;ais", "Haoussa"], education: "Licence Sant&eacute;", zodiac: "Poissons",
  },
  {
    id: 12, name: "Abdoulaye", age: 31, city: "Cotonou", country: "B&eacute;nin",
    image: "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Streetwear africain", compat: 79, verified: false, online: true,
    bio: "D&eacute;veloppeur web freelance. Passionn&eacute; de jeux vid&eacute;o et de nouvelles technologies. &Acirc;me geek avec un c&oelig;ur tendre.",
    interests: ["Tech", "Gaming", "Manga", "Caf&eacute;"],
    profession: "D&eacute;veloppeur web", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGdsYXNzZXMlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m78", languages: ["Fran&ccedil;ais", "Fon", "Anglais"], education: "Autodidacte", zodiac: "G&eacute;meaux",
  },
  {
    id: 13, name: "Djamila", age: 28, city: "Douala", country: "Cameroun",
    image: "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBjb2xvcmZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3NDMyMTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Tresses color&eacute;es, audacieux", compat: 93, verified: true, online: false,
    bio: "Pharmacienne et passionn&eacute;e de photographie. J'adore capturer la beaut&eacute; de l'Afrique au quotidien.",
    interests: ["Photographie", "Sant&eacute;", "Voyages", "Nature"],
    profession: "Pharmacienne", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBjb2xvcmZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3NDMyMTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjdXJseSUyMGhhaXIlMjBqb3lmdWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m70", languages: ["Fran&ccedil;ais", "Anglais", "Douala"], education: "Doctorat Pharmacie", zodiac: "Lion",
  },
  {
    id: 14, name: "Youssouf", age: 29, city: "Libreville", country: "Gabon",
    image: "https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGdsYXNzZXMlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Lunettes, look intellectuel", compat: 85, verified: true, online: true,
    bio: "Professeur de litt&eacute;rature et po&egrave;te &agrave; ses heures. Les mots sont mon terrain de jeu pr&eacute;f&eacute;r&eacute;.",
    interests: ["Litt&eacute;rature", "Po&eacute;sie", "Th&eacute;&acirc;tre", "Vin"],
    profession: "Professeur", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGdsYXNzZXMlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1729974737691-7642c3d98e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHRyYWRpdGlvbmFsJTIwQWZyaWNhbiUyMGNsb3RoaW5nJTIwcmVnYWx8ZW58MXx8fHwxNzc0MzIxNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m75", languages: ["Fran&ccedil;ais", "Fang"], education: "Doctorat Lettres", zodiac: "Balance",
  },
  {
    id: 15, name: "Khadija", age: 26, city: "Casablanca", country: "Maroc",
    image: "https://images.unsplash.com/photo-1639531167411-2fbab09f57f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwc21pbGV8ZW58MXx8fHwxNzc0MzIxNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Chic minimaliste", compat: 88, verified: true, online: true,
    bio: "Architecte d'int&eacute;rieur. J'aime cr&eacute;er des espaces qui racontent une histoire.",
    interests: ["Design", "Architecture", "Caf&eacute;", "Randonn&eacute;e"],
    profession: "Architecte d'int&eacute;rieur", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1639531167411-2fbab09f57f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwc21pbGV8ZW58MXx8fHwxNzc0MzIxNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m68", languages: ["Fran&ccedil;ais", "Arabe", "Anglais"], education: "Master Architecture", zodiac: "Vierge",
  },
  {
    id: 16, name: "Tidiane", age: 34, city: "Bamako", country: "Mali",
    image: "https://images.unsplash.com/photo-1764562155681-948333d2d74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGF0aGxldGljJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMyMTU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Sportif, d&eacute;contract&eacute;", compat: 81, verified: true, online: false,
    bio: "Coach sportif et ancien joueur de basket. Je vis pour le d&eacute;passement de soi et les beaux moments.",
    interests: ["Sport", "Fitness", "Basketball", "Cuisine"],
    profession: "Coach sportif", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1764562155681-948333d2d74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGF0aGxldGljJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMyMTU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m90", languages: ["Fran&ccedil;ais", "Bambara"], education: "Licence STAPS", zodiac: "B&eacute;lier",
  },
  {
    id: 17, name: "Sira", age: 22, city: "Conakry", country: "Guin&eacute;e",
    image: "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjdXJseSUyMGhhaXIlMjBqb3lmdWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Curly hair, boho", compat: 94, verified: false, online: true,
    bio: "&Eacute;tudiante en communication et influenceuse mode. Je crois que le style, c'est l'expression de l'&acirc;me.",
    interests: ["Mode", "R&eacute;seaux sociaux", "Photo", "Caf&eacute;"],
    profession: "&Eacute;tudiante / Influenceuse", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjdXJseSUyMGhhaXIlMjBqb3lmdWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBjb2xvcmZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3NDMyMTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m63", languages: ["Fran&ccedil;ais", "Soussou"], education: "Licence Communication", zodiac: "Verseau",
  },
  {
    id: 18, name: "Boubacar", age: 36, city: "Dakar", country: "S&eacute;n&eacute;gal",
    image: "https://images.unsplash.com/photo-1729974737691-7642c3d98e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHRyYWRpdGlvbmFsJTIwQWZyaWNhbiUyMGNsb3RoaW5nJTIwcmVnYWx8ZW58MXx8fHwxNzc0MzIxNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Boubou royal, traditionnel", compat: 83, verified: true, online: false,
    bio: "Chef cuisinier sp&eacute;cialis&eacute; en gastronomie africaine fusion. La cuisine est mon langage d'amour.",
    interests: ["Cuisine", "Gastronomie", "Voyages", "Musique"],
    profession: "Chef cuisinier", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1729974737691-7642c3d98e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHRyYWRpdGlvbmFsJTIwQWZyaWNhbiUyMGNsb3RoaW5nJTIwcmVnYWx8ZW58MXx8fHwxNzc0MzIxNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1764562155681-948333d2d74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGF0aGxldGljJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMyMTU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m80", languages: ["Fran&ccedil;ais", "Wolof", "Anglais"], education: "&Eacute;cole h&ocirc;teli&egrave;re", zodiac: "Taureau",
  },
  {
    id: 19, name: "Rokia", age: 27, city: "Ouagadougou", country: "Burkina Faso",
    image: "https://images.unsplash.com/photo-1701884314987-09fb749e023b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGdvbGRlbiUyMGpld2Vscnl8ZW58MXx8fHwxNzc0MzIxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Headwrap dor&eacute;, bijoux", compat: 91, verified: true, online: true,
    bio: "Journaliste t&eacute;l&eacute; et militante pour l'&eacute;ducation des filles. Mon sourire est ma force.",
    interests: ["Journalisme", "&Eacute;ducation", "Lecture", "Tennis"],
    profession: "Journaliste TV", lookingFor: "Relation s&eacute;rieuse",
    photos: [
      "https://images.unsplash.com/photo-1701884314987-09fb749e023b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGdvbGRlbiUyMGpld2Vscnl8ZW58MXx8fHwxNzc0MzIxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m72", languages: ["Fran&ccedil;ais", "Moor&eacute;"], education: "Master Journalisme", zodiac: "Sagittaire",
  },
  {
    id: 20, name: "Kofi", age: 27, city: "Accra", country: "Ghana",
    image: "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Kente moderne, cr&eacute;atif", compat: 90, verified: true, online: true,
    bio: "Graphic designer et DJ le weekend. La cr&eacute;ativit&eacute; coule dans mes veines. Je cherche ma muse.",
    interests: ["Design", "Musique", "DJ", "Photographie"],
    profession: "Graphic Designer / DJ", lookingFor: "D&eacute;couvrir",
    photos: [
      "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m76", languages: ["Anglais", "Twi", "Fran&ccedil;ais"], education: "Bachelor Design", zodiac: "Scorpion",
  },
];

export interface Conversation {
  id: number;
  profileId: number;
  lastMessage: string;
  time: string;
  unread: number;
  messages: { from: "me" | "them"; text: string; time: string }[];
}

export const mockConversations: Conversation[] = [
  {
    id: 1, profileId: 1,
    lastMessage: "Oui j'adorerais visiter le march&eacute; de Bamako avec toi !",
    time: "14:32", unread: 2,
    messages: [
      { from: "me", text: "Salut Aminata, ton profil m'a vraiment touch&eacute;. Ta passion pour la mode mandingue est inspirante !", time: "13:45" },
      { from: "them", text: "Merci beaucoup ! C'est rare de croiser quelqu'un qui appr&eacute;cie autant la culture mandingue ici.", time: "13:52" },
      { from: "me", text: "Tu connais le march&eacute; artisanal de Bamako ? J'aimerais bien d&eacute;couvrir.", time: "14:10" },
      { from: "them", text: "Oui j'adorerais visiter le march&eacute; de Bamako avec toi !", time: "14:32" },
    ],
  },
  {
    id: 2, profileId: 3,
    lastMessage: "J'ai justement une exposition la semaine prochaine !",
    time: "11:20", unread: 1,
    messages: [
      { from: "them", text: "Hey ! J'ai vu que tu aimes aussi l'art. Tu peins ?", time: "10:00" },
      { from: "me", text: "Un peu ! Surtout de l'aquarelle. Toi tu exposes ?", time: "10:15" },
      { from: "them", text: "J'ai justement une exposition la semaine prochaine !", time: "11:20" },
    ],
  },
  {
    id: 3, profileId: 7,
    lastMessage: "On pourrait se retrouver au Caf&eacute; des Arts ce weekend ?",
    time: "Hier", unread: 0,
    messages: [
      { from: "me", text: "Bonsoir Fatoumata, tu es avocate c'est impressionnant !", time: "18:00" },
      { from: "them", text: "Merci ! Et toi, qu'est-ce que tu fais dans la vie ?", time: "18:30" },
      { from: "me", text: "Je suis dans le design. On a des passions compl&eacute;mentaires !", time: "19:00" },
      { from: "them", text: "On pourrait se retrouver au Caf&eacute; des Arts ce weekend ?", time: "19:45" },
    ],
  },
  {
    id: 4, profileId: 5,
    lastMessage: "Ton article sur la mode wax &eacute;tait g&eacute;nial !",
    time: "Lun", unread: 0,
    messages: [
      { from: "them", text: "Hello ! Je vois qu'on a la mode en commun.", time: "09:00" },
      { from: "me", text: "Absolument ! J'ai lu ton blog, c'est tr&egrave;s inspirant.", time: "09:30" },
      { from: "them", text: "Ton article sur la mode wax &eacute;tait g&eacute;nial !", time: "10:00" },
    ],
  },
];

export interface EventItem {
  id: number;
  title: string;
  date: string;
  time: string;
  city: string;
  image: string;
  attendees: number;
  type: string;
  price: string;
}

export const mockEvents: EventItem[] = [
  { id: 1, title: "Soir&eacute;e c&eacute;libataires Abidjan", date: "5 Avril 2026", time: "19h - 23h", city: "Abidjan", image: "https://images.unsplash.com/photo-1773040835786-bc72d16c3e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwc2luZ2xlcyUyMHBhcnR5JTIwc29jaWFsJTIwZXZlbnQlMjBuaWdodHxlbnwxfHx8fDE3NzQzMjI0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080", attendees: 45, type: "Soir&eacute;e", price: "5 000 FCFA" },
  { id: 2, title: "Speed Dating Dakar Premium", date: "12 Avril 2026", time: "18h - 21h", city: "Dakar", image: "https://images.unsplash.com/photo-1685575002758-9d01a2027f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwY29mZmVlJTIwY2FmZSUyMGNvbnZlcnNhdGlvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzIyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080", attendees: 30, type: "Speed Dating", price: "7 500 FCFA" },
  { id: 3, title: "Brunch & Mode Accra", date: "19 Avril 2026", time: "10h - 14h", city: "Accra", image: "https://images.unsplash.com/photo-1660528682209-cf7d403c2613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGRhbmNpbmclMjBwYXJ0eSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDMyMjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080", attendees: 60, type: "Brunch", price: "10 000 FCFA" },
  { id: 4, title: "Atelier cuisine & rencontre Bamako", date: "26 Avril 2026", time: "15h - 19h", city: "Bamako", image: "https://images.unsplash.com/photo-1653242832879-d730d48617f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwcm9tYW50aWMlMjBkaW5uZXIlMjBkYXRlfGVufDF8fHx8MTc3NDMyMjQ4OXww&ixlib=rb-4.1.0&q=80&w=1080", attendees: 24, type: "Atelier", price: "3 000 FCFA" },
  { id: 5, title: "Gala des c&eacute;libataires Douala", date: "3 Mai 2026", time: "20h - 01h", city: "Douala", image: "https://images.unsplash.com/photo-1716475816753-0a61b8fb13bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGhvbGRpbmclMjBoYW5kcyUyMHdhbGtpbmclMjBzdW5zZXR8ZW58MXx8fHwxNzc0MzIyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080", attendees: 80, type: "Gala", price: "15 000 FCFA" },
  { id: 6, title: "Pique-nique romantique Conakry", date: "10 Mai 2026", time: "11h - 16h", city: "Conakry", image: "https://images.unsplash.com/photo-1626375362529-ab540f0dc801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGVuZ2FnZW1lbnQlMjByaW5nJTIwcHJvcG9zYWwlMjBsb3ZlfGVufDF8fHx8MTc3NDMyMjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080", attendees: 35, type: "Pique-nique", price: "2 500 FCFA" },
];