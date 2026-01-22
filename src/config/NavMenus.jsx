import { auth } from "../lib/firebase";

export const publicMenu = [
  { label: "Manifiesto", path: "/manifiesto" },
  { label: "Producciones", path: "/producciones" },
  { label: "Servicios", path: "/servicios" },
  { label: "Nosotros", path: "/nosotros" },
  { label: "Notas", path: "/notes" },
];

export const cmsMenu = [
  { label: "Dashboard", path: "/cms" },
  { label: "Entradas", path: "/cms/entradas" },
  { label: "Películas", path: "/cms/peliculas" },
  { label: "Libros", path: "/cms/libros" },
  { label: "Notas", path: "/cms/notas" },
  { label: "Cerrar Sesión", action: () => auth.signOut(), },
];