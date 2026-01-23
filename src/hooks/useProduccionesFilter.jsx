import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

export function useProduccionesFilter(items = []) {
    const [searchParams, setSearchParams] = useSearchParams();
    
    const activeFilter = searchParams.get("tipo") ?? "ALL";

    const filters = useMemo(() => {
        const tipos = Array.from(
        new Set(items.map((item) => item.tipo).filter(Boolean))
        );

        return [
        { label: "Todos", value: "ALL" },
        ...tipos.map((tipo) => ({
            label: tipo,
            value: tipo,
            slug: tipo.toLowerCase().replace(/\s+/g, "-"),
        })),
        ];
    }, [items]);

    const filteredItems = useMemo(() => {
        if (activeFilter === "ALL") return items;
        return items.filter(
        (item) =>
            item.tipo?.toLowerCase() === activeFilter.toLowerCase()
        );
    }, [items, activeFilter]);

    const setActiveFilter = (value) => {
        if (value === "ALL") {
        searchParams.delete("tipo");
        setSearchParams(searchParams);
        } else {
        setSearchParams({ tipo: value });
        }
    };

    return {
        filters,
        activeFilter,
        setActiveFilter,
        filteredItems,
    };
    }