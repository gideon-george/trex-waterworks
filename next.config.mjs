/**
 * The site is deployed as a static export to GitHub Pages
 * (https://gideon-george.github.io/trex-waterworks). GitHub Pages serves the
 * site under the /trex-waterworks sub-path, so basePath is set only during the
 * CI build — local `npm run dev` still runs at http://localhost:3000/.
 */
const isCiBuild = process.env.GITHUB_ACTIONS === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: isCiBuild ? "/trex-waterworks" : "",
  images: {
    // GitHub Pages has no image-optimization server.
    unoptimized: true,
  },
};

export default nextConfig;
