/**
 * images.js
 *
 * Rules for every image upload of the app (profile picture, image contents of the card back), shared by the upload fields and
 * the Zod schema so the UI and the validation never disagree.
 */

// Image types the browser can show everywhere (no SVG: it can contain scripts).
export const IMAGE_ACCEPT = ["image/png", "image/jpeg", "image/webp"];

export const MAX_IMAGE_MB = 5;
export const MAX_IMAGE_BYTES = MAX_IMAGE_MB * 1024 * 1024;

// Messages for the reasons the upload widget can refuse a file.
export const IMAGE_REJECT_MESSAGES = {
  FILE_INVALID_TYPE: "Please choose a PNG, JPG or WebP image.",
  FILE_TOO_LARGE: `The image must be ${MAX_IMAGE_MB} MB or smaller`,
};
export const DEFAULT_IMAGE_REJECT_MESSAGE =
  "This file cannot be used. Please choose another image.";
