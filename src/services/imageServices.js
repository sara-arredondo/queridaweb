const images = import.meta.glob(
  "../assets/projects/**/*.jpg",
  {
    eager: true,
    import: "default",
  }
);

const getImage = (path) => {
  const key = Object.keys(images).find((image) =>
    image.endsWith(path)
  );

  return key ? images[key] : null;
};

export const getProjectCover = (slug) =>
  getImage(`${slug}/cover.jpg`);

export const getProjectPoster = (slug) =>
  getImage(`${slug}/poster.jpg`);

export const getProjectGallery = (slug) =>
  Object.entries(images)
    .filter(([path]) =>
      path.includes(`${slug}/gallery/`)
    )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, image]) => image);