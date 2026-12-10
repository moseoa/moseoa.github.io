import { BANNER_CAPTIONS, DEFAULT_BANNER_CAPTION } from './bannerCaptions';

const bannerModules = import.meta.glob('../images/banner/*.jpg', {
  eager: true,
  import: 'default',
});

export const BANNER_PHOTOS = Object.entries(bannerModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => {
    const filename = path.split('/').pop();
    const caption = BANNER_CAPTIONS[filename] || DEFAULT_BANNER_CAPTION;
    return {
      id: path,
      filename,
      src,
      alt: caption.title || `Seoa sketchbook moment ${index + 1}`,
      title: caption.title,
      meta: caption.meta,
      description: caption.description,
    };
  });

export const BANNER_PHOTO_BY_FILENAME = Object.fromEntries(
  BANNER_PHOTOS.map((photo) => [photo.filename, photo])
);
