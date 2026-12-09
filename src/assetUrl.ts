// Files in /public are copied to the root of the build output, but they are only
// reachable under the app's base path (`/xp-advent-calendar`). Relative URLs such
// as `url("./gift-box.png")` resolve against the *document* URL, so they break
// whenever that URL has no trailing slash (e.g. `/xp-advent-calendar`, which is
// where Vite redirects `/`) -- the image is then requested from `/gift-box.png`.
// Building an absolute URL from the base keeps images working from any route.
const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Resolve a file from `/public` against the app's base path. */
export const publicAsset = (path: string) =>
  `${base}${path.replace(/^\.?\//, "")}`;
