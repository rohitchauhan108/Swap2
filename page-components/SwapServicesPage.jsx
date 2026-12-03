const services = [
  {
    title: 'Estimating & Takeoffs',
    description: 'Review drawings, quantify openings and prepare a quote for your supply scope.',
  },
  {
    title: 'Design, Engineering & Simulations',
    description: 'Develop system and glazing details and coordinate project-specific performance simulations as needed.',
  },
  {
    title: 'Shop Drawings',
    description: 'Prepare shop drawings showing dimensions, elevations, profiles and glazing details for review and sign-off.',
  },
  {
    title: 'Fabrication & Quality Control',
    description: 'Coordinate fabrication to approved shop drawings and check orders before shipment.',
  },
  {
    title: 'Logistics & Jobsite Delivery',
    description: 'Coordinate shipping, customs brokerage and jobsite delivery.',
  },
  {
    title: 'Additional Installation Crews',
    description: 'Additional crews are available as needed to support your glazing team.',
  },
];

export default function SwapServicesPage() {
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
            Our Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Send your final drawings to SWAP for a supply quote.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
        <section className="grid gap-4 sm:grid-cols-2" aria-label="SWAP services">
          {services.map((service) => (
            <article key={service.title} className="rounded-r-xl border border-slate-200 border-l-4 border-l-[#C59A45] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <h2 className="font-heading text-lg font-bold text-[#0A2540]">
                {service.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-3 rounded-xl border border-[#E8D8B3] bg-[#F8F2E3] px-5 py-5 shadow-sm sm:grid-cols-[0.65fr_1.35fr] sm:items-center sm:px-6 sm:py-6" aria-label="Manufacturing lead time">
          <p className="font-heading text-3xl font-bold text-[#0A2540] sm:text-4xl">6 to 8 Weeks</p>
          <p className="font-semibold leading-relaxed text-slate-700">
            Manufacturing lead time starts when shop drawings are signed.
          </p>
        </section>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-heading text-xl font-bold text-[#0A2540] sm:text-2xl">
            Architectural Glass Options
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Float and ultra-clear, tinted, mirror, satin and painted, curved (bent), laminated (colored or extra-clear), tempered, safety and security, acoustic, bird-friendly, and lower-carbon.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Low-E, solar-control (including solar Low-E and reflective), anti-reflective and high-reflective, glare-control, and solar energy glass.
          </p>
        </section>

        <section className="mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-heading text-xl font-bold text-[#0A2540] sm:text-2xl">
            European System & Glass Partners
          </h2>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            <div className="grid gap-1 sm:grid-cols-[100px_1fr] sm:gap-3">
              <dt className="text-xs font-bold uppercase text-[#806127]">Systems</dt>
              <dd>Aliplast, Aluplast, Aluprof, Aluwood, ASAS, Cortizo, Forster, Hansen, Reynaers Aluminium, Schüco and Veratec.</dd>
            </div>
            <div className="grid gap-1 sm:grid-cols-[100px_1fr] sm:gap-3">
              <dt className="text-xs font-bold uppercase text-[#806127]">Glass</dt>
              <dd>AGC, Guardian Glass, Press Glass, Saint-Gobain and Şişecam.</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
