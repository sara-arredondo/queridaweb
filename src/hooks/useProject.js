import { useEffect, useState } from "react";

import { getProjectBySlug } from "../services/projectService";

export default function useProject(slug) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;

    const loadProject = async () => {
      try {
        setLoading(true);

        const data = await getProjectBySlug(slug);

        setProject(data);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [slug]);

  return {
    project,
    loading,
    error,
  };
}