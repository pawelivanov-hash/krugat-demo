interface ExchangePageProps {
  params: { id: string };
}

export default function ExchangePage({ params }: ExchangePageProps) {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold">Exchange</h1>
      <p className="text-slate-600">Exchange ID: {params.id}</p>
    </section>
  );
}
