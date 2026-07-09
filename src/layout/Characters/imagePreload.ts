const imagePromiseCache = new Map<string, Promise<void>>();

function preloadImage(src: string): Promise<void> {
  const cachedPromise = imagePromiseCache.get(src);

  if (cachedPromise) {
    return cachedPromise;
  }

  const preloadPromise = new Promise<void>((resolve) => {
    const img = new Image();

    img.decoding = "async";
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;

    if (img.complete) {
      resolve();
    }
  });

  imagePromiseCache.set(src, preloadPromise);

  return preloadPromise;
}

export type CharacterImagePaths = {
  withTextPath: string;
  withoutTextPath: string;
  profilePath: string;
};

export function preloadCharacterImages(character: CharacterImagePaths) {
  return Promise.all([
    preloadImage(character.withoutTextPath),
    preloadImage(character.profilePath),
    preloadImage(character.withTextPath),
  ]);
}
