/* ═══════════════════════════════════════════════════
   IPPOO Rencontre - Shared mock data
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
    bio: "Passionnée de mode et de culture mandingue. J'aime les soirées calmes et les conversations profondes.",
    interests: ["Mode africaine", "Cuisine", "Lecture", "Voyages"],
    profession: "Styliste", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1770777353033-e32b07f31a6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBlbGVnYW50JTIwZ29sZCUyMGpld2VscnklMjBiZWF1dHl8ZW58MXx8fHwxNzc0MzExNTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGNvbG9yZnVsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTYxODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 2, name: "Kwame", age: 33, city: "Accra", country: "Ghana",
    image: "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Chemise africaine, look chic", compat: 88, verified: true, online: false,
    bio: "Entrepreneur dans le tech à Accra. Fan de kente et de musique highlife. Je cherche quelqu'un d'authentique.",
    interests: ["Tech", "Musique", "Sport", "Entrepreneuriat"],
    profession: "Entrepreneur Tech", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 3, name: "Aissatou", age: 25, city: "Conakry", country: "Guinée",
    image: "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Afro naturel, boho chic", compat: 95, verified: true, online: true,
    bio: "Artiste peintre et danseuse. Mon énergie est solaire. Je cherche un partenaire créatif et bienveillant.",
    interests: ["Art", "Danse", "Nature", "Spiritualité"],
    profession: "Artiste peintre", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767899326872-bea51cc32800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZWxlZ2FudCUyMGRyZXNzJTIwcGFydHklMjBuaWdodHxlbnwxfHx8fDE3NzQzMTYxOTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 4, name: "Ibrahim", age: 30, city: "Dakar", country: "Sénégal",
    image: "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Boubou minimaliste", compat: 86, verified: true, online: true,
    bio: "Médecin à Dakar, passionné de littérature et de cuisine sénégalaise. Cherche une âme sŸur avec des valeurs fortes.",
    interests: ["Littérature", "Cuisine", "Yoga", "Cinéma"],
    profession: "Médecin", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 5, name: "Nadia", age: 29, city: "Abidjan", country: "Côte d'Ivoire",
    image: "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGNvbG9yZnVsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTYxODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Headwrap, wax moderne", compat: 92, verified: true, online: false,
    bio: "Journaliste et blogueuse mode à Abidjan. J'aime découvrir de nouveaux restaurants et voyager en Afrique.",
    interests: ["Mode", "Blogging", "Restaurants", "Voyages"],
    profession: "Journaliste", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGNvbG9yZnVsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQzMTYxODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 6, name: "Moussa", age: 32, city: "Ouagadougou", country: "Burkina Faso",
    image: "https://images.unsplash.com/photo-1773932545962-1566371d30cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGRyZWFkbG9ja3MlMjBhcnRpc3RpYyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Dreadlocks, artistique", compat: 89, verified: true, online: true,
    bio: "Musicien et producteur. Ma vie tourne autour de la création. Je cherche quelqu'un qui vibre comme moi.",
    interests: ["Musique", "Production", "Cinéma", "Basketball"],
    profession: "Musicien", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1773932545962-1566371d30cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGRyZWFkbG9ja3MlMjBhcnRpc3RpYyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 7, name: "Fatoumata", age: 26, city: "Abidjan", country: "Côte d'Ivoire",
    image: "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0cmFkaXRpb25hbCUyMGjev2VscnklMjByZWdhbCUyMGdvbGRlbnxlbnwxfHx8fDE3NzQzMTYxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Bijoux traditionnels, regal", compat: 96, verified: true, online: true,
    bio: "Avocate le jour, passionnée de yoga et de méditation le soir. Je crois aux belles énergies.",
    interests: ["Yoga", "Méditation", "Droit", "Voyages"],
    profession: "Avocate", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0cmFkaXRpb25hbCUyMGjev2VscnklMjByZWdhbCUyMGdvbGRlbnxlbnwxfHx8fDE3NzQzMTYxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767899326872-bea51cc32800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZWxlZ2FudCUyMGRyZXNzJTIwcGFydHklMjBuaWdodHxlbnwxfHx8fDE3NzQzMTYxOTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 8, name: "Oumar", age: 28, city: "Dakar", country: "Sénégal",
    image: "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Tenue traditionnelle", compat: 84, verified: false, online: false,
    bio: "Architecte et amateur de design africain. Je construis des espaces, je cherche aussi à construire un lien fort.",
    interests: ["Architecture", "Design", "Photographie", "Sport"],
    profession: "Architecte", lookingFor: "Amitié",
    photos: [
      "https://images.unsplash.com/photo-1695917647199-2564d52b3b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMxNjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 9, name: "Mariam", age: 24, city: "Lomé", country: "Togo",
    image: "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Natural hair, casual chic", compat: 90, verified: true, online: true,
    bio: "Étudiante en marketing digital. J'adore la danse, le théâtre et les marchés locaux.",
    interests: ["Marketing", "Danse", "Théâtre", "Mode"],
    profession: "Étudiante", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
  },
  {
    id: 10, name: "Sékou", age: 35, city: "Abidjan", country: "Côte d'Ivoire",
    image: "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Costume, look business", compat: 82, verified: true, online: false,
    bio: "Directeur commercial. Homme de foi et de valeurs. Je cherche une compagne pour construire ensemble.",
    interests: ["Business", "Foi", "Football", "Famille"],
    profession: "Directeur commercial", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m82", languages: ["Français", "Dioula"], education: "Master Commerce", zodiac: "Capricorne",
  },
  {
    id: 11, name: "Awa", age: 23, city: "Niamey", country: "Niger",
    image: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Wax coloré, moderne", compat: 87, verified: true, online: true,
    bio: "Infirmière de jour, chanteuse le soir. J'aime les gens authentiques et les rires sincères.",
    interests: ["Musique", "Santé", "Cuisine", "Danse"],
    profession: "Infirmière", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1639531167411-2fbab09f57f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwc21pbGV8ZW58MXx8fHwxNzc0MzIxNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m65", languages: ["Français", "Haoussa"], education: "Licence Santé", zodiac: "Poissons",
  },
  {
    id: 12, name: "Abdoulaye", age: 31, city: "Cotonou", country: "Bénin",
    image: "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Streetwear africain", compat: 79, verified: false, online: true,
    bio: "Développeur web freelance. Passionné de jeux vidéo et de nouvelles technologies. Âme geek avec un cŸur tendre.",
    interests: ["Tech", "Gaming", "Manga", "Café"],
    profession: "Développeur web", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGdsYXNzZXMlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m78", languages: ["Français", "Fon", "Anglais"], education: "Autodidacte", zodiac: "Gémeaux",
  },
  {
    id: 13, name: "Djamila", age: 28, city: "Douala", country: "Cameroun",
    image: "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBjb2xvcmZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3NDMyMTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Tresses colorées, audacieux", compat: 93, verified: true, online: false,
    bio: "Pharmacienne et passionnée de photographie. J'adore capturer la beauté de l'Afrique au quotidien.",
    interests: ["Photographie", "Santé", "Voyages", "Nature"],
    profession: "Pharmacienne", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBjb2xvcmZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3NDMyMTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjdXJseSUyMGhhaXIlMjBqb3lmdWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m70", languages: ["Français", "Anglais", "Douala"], education: "Doctorat Pharmacie", zodiac: "Lion",
  },
  {
    id: 14, name: "Youssouf", age: 29, city: "Libreville", country: "Gabon",
    image: "https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGdsYXNzZXMlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Lunettes, look intellectuel", compat: 85, verified: true, online: true,
    bio: "Professeur de littérature et poète à ses heures. Les mots sont mon terrain de jeu préféré.",
    interests: ["Littérature", "Poésie", "Théâtre", "Vin"],
    profession: "Professeur", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGdsYXNzZXMlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1729974737691-7642c3d98e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHRyYWRpdGlvbmFsJTIwQWZyaWNhbiUyMGNsb3RoaW5nJTIwcmVnYWx8ZW58MXx8fHwxNzc0MzIxNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m75", languages: ["Français", "Fang"], education: "Doctorat Lettres", zodiac: "Balance",
  },
  {
    id: 15, name: "Khadija", age: 26, city: "Casablanca", country: "Maroc",
    image: "https://images.unsplash.com/photo-1639531167411-2fbab09f57f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwc21pbGV8ZW58MXx8fHwxNzc0MzIxNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Chic minimaliste", compat: 88, verified: true, online: true,
    bio: "Architecte d'intérieur. J'aime créer des espaces qui racontent une histoire.",
    interests: ["Design", "Architecture", "Café", "Randonnée"],
    profession: "Architecte d'intérieur", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1639531167411-2fbab09f57f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwYmVhdXR5JTIwc21pbGV8ZW58MXx8fHwxNzc0MzIxNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m68", languages: ["Français", "Arabe", "Anglais"], education: "Master Architecture", zodiac: "Vierge",
  },
  {
    id: 16, name: "Tidiane", age: 34, city: "Bamako", country: "Mali",
    image: "https://images.unsplash.com/photo-1764562155681-948333d2d74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGF0aGxldGljJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMyMTU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Sportif, décontracté", compat: 81, verified: true, online: false,
    bio: "Coach sportif et ancien joueur de basket. Je vis pour le dépassement de soi et les beaux moments.",
    interests: ["Sport", "Fitness", "Basketball", "Cuisine"],
    profession: "Coach sportif", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1764562155681-948333d2d74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGF0aGxldGljJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMyMTU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m90", languages: ["Français", "Bambara"], education: "Licence STAPS", zodiac: "Bélier",
  },
  {
    id: 17, name: "Sira", age: 22, city: "Conakry", country: "Guinée",
    image: "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjdXJseSUyMGhhaXIlMjBqb3lmdWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Curly hair, boho", compat: 94, verified: false, online: true,
    bio: "Étudiante en communication et influenceuse mode. Je crois que le style, c'est l'expression de l'âme.",
    interests: ["Mode", "Réseaux sociaux", "Photo", "Café"],
    profession: "Étudiante / Influenceuse", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1770283553838-769c5f97d55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjdXJseSUyMGhhaXIlMjBqb3lmdWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQzMjE1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBjb2xvcmZ1bCUyMGRyZXNzfGVufDF8fHx8MTc3NDMyMTU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m63", languages: ["Français", "Soussou"], education: "Licence Communication", zodiac: "Verseau",
  },
  {
    id: 18, name: "Boubacar", age: 36, city: "Dakar", country: "Sénégal",
    image: "https://images.unsplash.com/photo-1729974737691-7642c3d98e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHRyYWRpdGlvbmFsJTIwQWZyaWNhbiUyMGNsb3RoaW5nJTIwcmVnYWx8ZW58MXx8fHwxNzc0MzIxNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Boubou royal, traditionnel", compat: 83, verified: true, online: false,
    bio: "Chef cuisinier spécialisé en gastronomie africaine fusion. La cuisine est mon langage d'amour.",
    interests: ["Cuisine", "Gastronomie", "Voyages", "Musique"],
    profession: "Chef cuisinier", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1729974737691-7642c3d98e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHRyYWRpdGlvbmFsJTIwQWZyaWNhbiUyMGNsb3RoaW5nJTIwcmVnYWx8ZW58MXx8fHwxNzc0MzIxNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1764562155681-948333d2d74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGF0aGxldGljJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDMyMTU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m80", languages: ["Français", "Wolof", "Anglais"], education: "École hôtelière", zodiac: "Taureau",
  },
  {
    id: 19, name: "Rokia", age: 27, city: "Ouagadougou", country: "Burkina Faso",
    image: "https://images.unsplash.com/photo-1701884314987-09fb749e023b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGdvbGRlbiUyMGpld2Vscnl8ZW58MXx8fHwxNzc0MzIxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Headwrap doré, bijoux", compat: 91, verified: true, online: true,
    bio: "Journaliste télé et militante pour l'éducation des filles. Mon sourire est ma force.",
    interests: ["Journalisme", "Éducation", "Lecture", "Tennis"],
    profession: "Journaliste TV", lookingFor: "Relation sérieuse",
    photos: [
      "https://images.unsplash.com/photo-1701884314987-09fb749e023b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoZWFkd3JhcCUyMGdvbGRlbiUyMGpld2Vscnl8ZW58MXx8fHwxNzc0MzIxNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwcG9ydHJhaXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDMyMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m72", languages: ["Français", "Mooré"], education: "Master Journalisme", zodiac: "Sagittaire",
  },
  {
    id: 20, name: "Kofi", age: 27, city: "Accra", country: "Ghana",
    image: "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    style: "Kente moderne, créatif", compat: 90, verified: true, online: true,
    bio: "Graphic designer et DJ le weekend. La créativité coule dans mes veines. Je cherche ma muse.",
    interests: ["Design", "Musique", "DJ", "Photographie"],
    profession: "Graphic Designer / DJ", lookingFor: "Découvrir",
    photos: [
      "https://images.unsplash.com/photo-1624670319970-37aa780d4874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdCUyMGRyYW1hdGljJTIwbGlnaHQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MzExNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625987980137-b0c32307e9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMGhhbmRzb21lJTIwcG9ydHJhaXQlMjB1cmJhbnxlbnwxfHx8fDE3NzQzMjE1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    height: "1m76", languages: ["Anglais", "Twi", "Français"], education: "Bachelor Design", zodiac: "Scorpion",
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
    lastMessage: "Oui j'adorerais visiter le marché de Bamako avec toi !",
    time: "14:32", unread: 2,
    messages: [
      { from: "me", text: "Salut Aminata, ton profil m'a vraiment touché. Ta passion pour la mode mandingue est inspirante !", time: "13:45" },
      { from: "them", text: "Merci beaucoup ! C'est rare de croiser quelqu'un qui apprécie autant la culture mandingue ici.", time: "13:52" },
      { from: "me", text: "Tu connais le marché artisanal de Bamako ? J'aimerais bien découvrir.", time: "14:10" },
      { from: "them", text: "Oui j'adorerais visiter le marché de Bamako avec toi !", time: "14:32" },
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
    lastMessage: "On pourrait se retrouver au Café des Arts ce weekend ?",
    time: "Hier", unread: 0,
    messages: [
      { from: "me", text: "Bonsoir Fatoumata, tu es avocate c'est impressionnant !", time: "18:00" },
      { from: "them", text: "Merci ! Et toi, qu'est-ce que tu fais dans la vie ?", time: "18:30" },
      { from: "me", text: "Je suis dans le design. On a des passions complémentaires !", time: "19:00" },
      { from: "them", text: "On pourrait se retrouver au Café des Arts ce weekend ?", time: "19:45" },
    ],
  },
  {
    id: 4, profileId: 5,
    lastMessage: "Ton article sur la mode wax était génial !",
    time: "Lun", unread: 0,
    messages: [
      { from: "them", text: "Hello ! Je vois qu'on a la mode en commun.", time: "09:00" },
      { from: "me", text: "Absolument ! J'ai lu ton blog, c'est très inspirant.", time: "09:30" },
      { from: "them", text: "Ton article sur la mode wax était génial !", time: "10:00" },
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
  { id: 1, title: "Soirée célibataires Abidjan", date: "5 Avril 2026", time: "19h - 23h", city: "Abidjan", image: "https://images.unsplash.com/photo-1773040835786-bc72d16c3e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwc2luZ2xlcyUyMHBhcnR5JTIwc29jaWFsJTIwZXZlbnQlMjBuaWdodHxlbnwxfHx8fDE3NzQzMjI0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080", attendees: 45, type: "Soirée", price: "5 000 FCFA" },
  { id: 2, title: "Speed Dating Dakar Premium", date: "12 Avril 2026", time: "18h - 21h", city: "Dakar", image: "https://images.unsplash.com/photo-1685575002758-9d01a2027f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwY29mZmVlJTIwY2FmZSUyMGNvbnZlcnNhdGlvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzIyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080", attendees: 30, type: "Speed Dating", price: "7 500 FCFA" },
  { id: 3, title: "Brunch & Mode Accra", date: "19 Avril 2026", time: "10h - 14h", city: "Accra", image: "https://images.unsplash.com/photo-1660528682209-cf7d403c2613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGRhbmNpbmclMjBwYXJ0eSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDMyMjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080", attendees: 60, type: "Brunch", price: "10 000 FCFA" },
  { id: 4, title: "Atelier cuisine & rencontre Bamako", date: "26 Avril 2026", time: "15h - 19h", city: "Bamako", image: "https://images.unsplash.com/photo-1653242832879-d730d48617f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY291cGxlJTIwcm9tYW50aWMlMjBkaW5uZXIlMjBkYXRlfGVufDF8fHx8MTc3NDMyMjQ4OXww&ixlib=rb-4.1.0&q=80&w=1080", attendees: 24, type: "Atelier", price: "3 000 FCFA" },
  { id: 5, title: "Gala des célibataires Douala", date: "3 Mai 2026", time: "20h - 01h", city: "Douala", image: "https://images.unsplash.com/photo-1716475816753-0a61b8fb13bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGhvbGRpbmclMjBoYW5kcyUyMHdhbGtpbmclMjBzdW5zZXR8ZW58MXx8fHwxNzc0MzIyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080", attendees: 80, type: "Gala", price: "15 000 FCFA" },
  { id: 6, title: "Pique-nique romantique Conakry", date: "10 Mai 2026", time: "11h - 16h", city: "Conakry", image: "https://images.unsplash.com/photo-1626375362529-ab540f0dc801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMGNvdXBsZSUyMGVuZ2FnZW1lbnQlMjByaW5nJTIwcHJvcG9zYWwlMjBsb3ZlfGVufDF8fHx8MTc3NDMyMjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080", attendees: 35, type: "Pique-nique", price: "2 500 FCFA" },
];