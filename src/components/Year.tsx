/** Copyright year, cached at build time (fine for a footer). */
export async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
