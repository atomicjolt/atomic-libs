// Vite's `?raw` imports: a file's contents as a string (used to show example
// files as story snippets).
declare module "*?raw" {
  const content: string;
  export default content;
}
