import { collection, doc, setDoc } from "firebase/firestore";

import { db } from "../lib/firebase";
import { dataProjects } from "../data/dataProjects";

export const seedProjects = async () => {
  try {
    const projectsRef = collection(db, "projects");

    for (const project of dataProjects) {
      await setDoc(doc(projectsRef, project.slug), project);
    }

    console.log("✅ Projects seeded successfully.");
  } catch (error) {
    console.error("❌ Error seeding projects:", error);
  }
};