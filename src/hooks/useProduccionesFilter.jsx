import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

const normalize = (str) =>
  str.toLowerCase().replace(/\s+/g, "-");

export function useProduccionesFilter(items = []) {
  const { tipo } = useParams();
  const navigate = useNavigate();

  const activeFilter = tipo ?? "ALL";

  const filters = useMemo(() => {
    const tipos = Array.from(
      new Set(items.map((item) => item.tipo).filter(Boolean))
    );

    return [
      { label: "Todos", value: "ALL" },
      ...tipos.map((t) => ({
        label: t,
        value: normalize(t),
        original: t,
      })),
    ];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeFilter === "ALL") return items;

    return items.filter(
      (item) => normalize(item.tipo) === activeFilter
    );
  }, [items, activeFilter]);

  const setActiveFilter = (value) => {
    if (value === "ALL") {
      navigate("/proyectos");
    } else {
      navigate(`/proyectos/${value}`);
    }
  };

  return {
    filters,
    activeFilter,
    setActiveFilter,
    filteredItems,
  };
}