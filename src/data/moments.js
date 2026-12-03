// Drop personal images into src/assets/moments. Vite discovers and optimizes
// supported image files automatically; add optional metadata below by filename.
// Keep alt text descriptive. Captions and dates are optional.
const photos = import.meta.glob("../assets/moments/*.{avif,jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

const details = {
  // "desk.jpg": { alt: "My desk by the window", caption: "A quiet workday", date: "2026-11" },
};

const moments = Object.entries(photos).map(([path, src]) => {
  const filename = path.split("/").pop();
  const metadata = details[filename] || {};
  const readableName = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .trim();

  return {
    src,
    alt: metadata.alt || readableName || "Personal photograph",
    caption: metadata.caption || "",
    date: metadata.date || "",
  };
});

export default moments;
