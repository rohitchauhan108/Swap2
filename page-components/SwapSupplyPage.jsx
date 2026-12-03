const supplyCategories = [
  {
    title: 'Façades & Commercial Glazing',
    items: [
      'Curtain walls',
      'Commercial storefronts',
      'Structural glass façades',
      'Glass canopies, skylights & atriums',
      'Office & interior glass partitions',
      'Wintergardens & sunrooms',
      'Glass balconies',
    ],
  },
  {
    title: 'Materials & Architectural Glass',
    items: [
      'Aluminum & steel systems',
      'Wood & wood-clad systems',
      'PVC (uPVC) systems',
      'Insulated glazing units',
      'Solar-control & Low-E glass',
      'Hurricane-impact & safety glass',
      'Laminated & tempered glass',
    ],
  },
  {
    title: 'Window Systems',
    items: [
      'Acoustic windows',
      'Casement & awning windows',
      'Fire-rated windows',
      'Fixed & picture windows',
      'Historic replication windows',
      'Hopper windows',
      'Skylights & roof windows',
      'Tilt-and-turn windows',
    ],
  },
  {
    title: 'Door & Sliding Systems',
    items: [
      'Architectural entrance doors',
      'Bi-fold doors & folding glass walls',
      'Fire-rated & security doors',
      'French & terrace doors',
      'Lift-and-slide patio doors',
      'Pivot entry doors',
      'Slim-frame interior doors',
      'Tilt-and-slide patio doors',
    ],
  },
];

export default function SwapSupplyPage() {
  return (
    <div className="w-full bg-[#FAFAFA]">
      <section className="relative isolate overflow-hidden bg-swap-navy-radial py-14 text-white sm:py-16">
        <div className="absolute inset-0 bg-architectural-grid-dark opacity-70" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_45%,rgba(197,154,69,0.16),transparent_42%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#E6C687]">
            <span className="h-0.5 w-9 bg-[#C59A45]" aria-hidden="true" />
            For glazing contractors
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            What SWAP Supplies
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Windows, doors, curtain walls and glass for residential, commercial and institutional projects.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-5 sm:grid-cols-2">
          {supplyCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-r-xl border border-slate-200 border-l-4 border-l-[#C59A45] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
            >
              <h2 className="border-b border-slate-200 pb-3 font-heading text-lg font-bold text-[#0A2540] sm:text-xl">
                {category.title}
              </h2>
              <ul className="mt-3 list-[square] space-y-1 pl-4 text-sm leading-relaxed text-slate-700 marker:text-[#9A762F] sm:text-base">
                {category.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <section className="mt-6 rounded-xl border border-[#E8D8B3] bg-[#F8F2E3] px-5 py-5 shadow-sm sm:px-6 sm:py-6" aria-labelledby="supply-scope">
          <h2 id="supply-scope" className="font-heading text-lg font-bold text-[#0A2540] sm:text-xl">
            Choose Your Supply Scope
          </h2>
          <div className="mt-3 grid gap-3 font-semibold text-slate-700 sm:grid-cols-3 sm:gap-0">
            <p className="sm:border-r sm:border-[#D9C89F] sm:pr-5">Fabricated profiles only</p>
            <p className="sm:border-r sm:border-[#D9C89F] sm:px-5">Glass only</p>
            <p className="sm:pl-5">Fabricated profiles with glass</p>
          </div>
        </section>
      </section>
    </div>
  );
}
