export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="kicker">Error 404</p>
      <h1 className="display mt-6 text-6xl sm:text-8xl">Nothing here.</h1>
      <a href="/" className="btn-red mt-10">Back to the record</a>
    </section>
  );
}
