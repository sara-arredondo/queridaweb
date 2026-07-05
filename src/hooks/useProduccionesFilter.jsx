import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

const normalize = (str) =>
  str.toLowerCase().replace(/\s+/g, "-");

const STATUS_ORDER = [
  "Desarrollo",
  "Producción",
  "Distribución",
];

export function useProduccionesFilter(items = []) {
  const { tipo } = useParams();
  const navigate = useNavigate();

  const activeFilter = tipo ?? "ALL";

  const filters = useMemo(() => {
    return [
      {
        label: "Todos",
        value: "ALL",
      },
      ...STATUS_ORDER
        .filter((status) =>
          items.some((item) => item.status === status)
        )
        .map((status) => ({
          label: status,
          value: normalize(status),
          original: status,
        })),
    ];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeFilter === "ALL") return items;

    return items.filter(
      (item) =>
        normalize(item.status ?? "") === activeFilter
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