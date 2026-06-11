export default function manifest() {
  return {
    name: "Unime - Carteirinha",
    short_name: "Carteirinha",
    description: "Carteirinha digital de estudante UNIME.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0608",
    theme_color: "#e7141a",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
