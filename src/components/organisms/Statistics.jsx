const stats = [
  ['180+', 'Expert courses'],
  ['92k', 'Active learners'],
  ['4.8/5', 'Average rating'],
  ['71%', 'Career impact'],
];

export default function Statistics() {
  return (
    <section className="bg-slate-950 px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="container-wide grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-3xl bg-white/10 p-6 text-center">
            <p className="text-4xl font-extrabold text-mint">{value}</p>
            <p className="mt-2 text-sm text-slate-300">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
