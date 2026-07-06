import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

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

export const getProjectBySlug = async (slug) => {
  const q = query(
    collection(db, "projects"),
    where("slug", "==", slug)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  return {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
};