import { useMemo, useState } from "react";

const normalize = (str) =>
  str.toLowerCase().replace(/\s+/g, "-");

const STATUS_ORDER = [
  "Desarrollo",
  "Producción",
  "Distribución",
];

export function useProduccionesFilter(items = []) {
  const [activeFilter, setActiveFilter] = useState("ALL");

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

  return {
    filters,
    activeFilter,
    setActiveFilter,
    filteredItems,
  };
}