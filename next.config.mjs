// BASE_PATH=/Portfolio npm run build makes a static copy in out/ for GitHub Pages.
const base = process.env.BASE_PATH || "";
export default { output: base ? "export" : undefined, basePath: base, trailingSlash: true, env: { NEXT_PUBLIC_BASE: base } };
