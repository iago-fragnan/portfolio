import Button from "../components/Button";

export default function NotFound() {
  return (
    <main className="wrapper flex flex-1 flex-col items-start justify-center gap-3 py-24">
      <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">404</p>
      <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Page not found</h1>
      <p className="text-muted">Página não encontrada</p>
      <Button href="/" className="mt-5">
        Back to home · Voltar ao início
      </Button>
    </main>
  );
}
