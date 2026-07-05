import { useEffect } from "react";
import { seedProjects } from "../seed/seedProjects"

const SeedProjects = () => {
  useEffect(() => {
    seedProjects();
  }, []);

  return <h1>Seeding projects...</h1>;
};

export default SeedProjects;