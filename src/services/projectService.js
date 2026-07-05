import { collection, getDocs } from "firebase/firestore";

import { db } from "../lib/firebase";

export const getProjects = async () => {
  const snapshot = await getDocs(collection(db, "projects"));

  console.log("Snapshot:", snapshot.docs.length);

  return snapshot.docs
    .map((doc) => ({
      ...doc.data(),
    }))
    .sort((a, b) => a.id - b.id);
};