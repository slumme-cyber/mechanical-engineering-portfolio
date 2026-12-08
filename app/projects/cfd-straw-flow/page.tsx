import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "CFD Straw Flow" };

const projectDetails = [
  {
    label: "Project Type",
    value: "Fluid Dynamics Project, Virginia Tech (Fall 2026)",
  },
  {
    label: "Role",
    value: "CFD simulation and post-processing (team of 2)",
  },
  {
    label: "Tools",
    value: "Ansys Fluent 2025 R2, SpaceClaim, Ansys Meshing",
  },
  {
    label: "Focus",
    value: "Hand theory vs. full 3D Navier–Stokes",
  },
];

const setupItems = [
  "One straw modeled instead of all 1,810, since each straw carries the same flow",
  "Inlet: uniform 2.47 m/s, the per-straw velocity from the hand calculation",
  "Outlet: 0 Pa gauge pressure; wall: no slip",
  "Laminar, steady solver with air at ρ = 1.23 kg/m³ and μ = 1.79 × 10⁻⁵ Pa·s, the same properties as the hand calculation",
  "Swept hex mesh with inflation layers at the wall, about 205,000 cells for the 12-in. straw, minimum orthogonal quality 0.87",
  "Converged to residuals below 10⁻⁶",
];

const results = [
  { label: "12-in. straw (actual)", hand: "10.68 Pa", cfd: "15.11 Pa", error: "29.3%" },
  { label: "3-ft straw (comparison)", hand: "32.03 Pa", cfd: "36.79 Pa", error: "12.9%" },
];

export default function CfdStrawFlowPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,38,58,0.10),transparent_38%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-40">
          <div>
            <Link
              href="/projects"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#7A263A]"
            >
              <span aria-hidden="true">←</span>
              Back to Projects
            </Link>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#7A263A]">
              Computational Fluid Dynamics Case Study
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              CFD Straw Flow
            </h1>

            <p className="mt-4 text-2xl font-medium text-slate-600">
              Checking a textbook pressure-drop calculation against a full 3D
              Navier–Stokes simulation.
            </p>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              Air flows through a bundle of drinking straws used to straighten
              the flow after a pipe bend. We solved the pressure drop by hand
              with laminar pipe-flow theory, then simulated a single straw in
              Ansys Fluent and compared the two. I set up and ran the
              simulations and processed the results.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                "Ansys Fluent",
                "Meshing",
                "Laminar Flow",
                "Hagen–Poiseuille",
                "Entrance Length",
                "Validation",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.25rem] bg-[#7A263A]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
              <div className="relative min-h-[420px]">
                <Image
                  src="/images/cfd-straw/geometry.png"
                  alt="Single-straw flow domain in Ansys with inlet and outlet boundary conditions"
                  fill
                  priority
                  className="object-contain p-6"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project details */}
      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-white/10 px-6 lg:grid-cols-4 lg:px-8">
          {projectDetails.map((detail) => (
            <div key={detail.label} className="bg-slate-950 px-6 py-8 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                {detail.label}
              </p>

              <p className="mt-3 text-base font-medium leading-7 text-white">
                {detail.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.65fr_1.35fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              The Problem
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              How much pressure do the straws cost?
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              Air flows at 5.0 ft³/s through a 12-in. duct after a mitered
              bend. Tightly packed 0.25-in.-diameter, 12-in.-long straws fill
              the duct to straighten the flow. The question is the extra
              pressure drop the straws add.
            </p>

            <p>
              By hand: about 1,810 straws fit in the duct, so each carries
              8.10 ft/s (2.47 m/s). That gives a Reynolds number of about
              1,075, which is laminar. Assuming fully developed flow, the
              Hagen–Poiseuille equation, Δp = 32μLV/D², gives{" "}
              <span className="font-semibold text-slate-900">
                0.223 lb/ft² (10.68 Pa)
              </span>
              .
            </p>

            <p>
              The assignment was to solve the same problem with CFD, find the
              percent error between the two, and explain where the difference
              comes from.
            </p>
          </div>
        </div>
      </section>

      {/* Setup */}
      <section className="border-y border-slate-200 bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              Simulation Setup
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              One straw, two lengths
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              I ran the real 12-in. straw, plus a 3-ft straw to test the
              fully developed assumption. Laminar theory says the flow needs
              an entrance length of ℓe = 0.06·Re·D ≈ 0.41 m to develop, which is
              longer than the 12-in. (0.305 m) straw.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            {setupItems.map((item) => (
              <div key={item} className="flex gap-4">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#7A263A]" />
                <p className="leading-7 text-slate-700">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-3xl">
            <ProjectImage
              src="/images/cfd-straw/3ft-residuals.png"
              alt="Fluent residuals for the 3-ft straw converging below 1e-6"
              caption="Residuals for the 3-ft straw, converged in 175 iterations"
            />
          </div>
        </div>
      </section>

      {/* Velocity development */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              Velocity Development
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Flat at the inlet, parabolic downstream
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Air enters with a uniform profile. The walls slow the flow near
              them, so the core speeds up to carry the same mass. In the
              12-in. straw the centerline reaches 4.82 m/s at the exit and is
              still rising. In the 3-ft straw it levels off at 4.92 m/s, very
              close to the 2V = 4.94 m/s that theory predicts for fully
              developed flow.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <ProjectImage
              src="/images/cfd-straw/12in-entrance-contour.png"
              alt="Velocity contour at the 12-in. straw entrance"
              caption="12-in. straw entrance: nearly uniform velocity"
            />

            <ProjectImage
              src="/images/cfd-straw/3ft-exit-contour.png"
              alt="Velocity contour at the 3-ft straw exit"
              caption="3-ft straw exit: fully developed parabolic profile"
            />

            <ProjectImage
              src="/images/cfd-straw/12in-velocity.png"
              alt="Centerline velocity along the 12-in. straw"
              caption="12-in. centerline velocity: never levels off"
            />

            <ProjectImage
              src="/images/cfd-straw/3ft-velocity.png"
              alt="Centerline velocity along the 3-ft straw"
              caption="3-ft centerline velocity: levels off near 0.4 m, matching ℓe ≈ 0.41 m"
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rose-300">
              Results
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Hand calculation vs. CFD
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Percent error is taken against the CFD, since it solves the full
              equations without the fully developed assumption.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-white/10">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <tr>
                  <th className="px-6 py-4">Case</th>
                  <th className="px-6 py-4">Hand Δp</th>
                  <th className="px-6 py-4">CFD Δp</th>
                  <th className="px-6 py-4">Error</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-lg">
                {results.map((row) => (
                  <tr key={row.label}>
                    <td className="px-6 py-5 font-medium">{row.label}</td>
                    <td className="px-6 py-5 text-slate-300">{row.hand}</td>
                    <td className="px-6 py-5 text-slate-300">{row.cfd}</td>
                    <td className="px-6 py-5 font-semibold text-rose-300">
                      {row.error}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <ProjectImage
              src="/images/cfd-straw/12in-pressure.png"
              alt="Centerline static pressure along the 12-in. straw"
              caption="12-in. static pressure: steep drop near the inlet"
              dark
            />

            <ProjectImage
              src="/images/cfd-straw/3ft-pressure.png"
              alt="Centerline static pressure along the 3-ft straw"
              caption="3-ft static pressure: straight line once the flow is developed"
              dark
            />
          </div>
        </div>
      </section>

      {/* Findings */}
      <section className="border-y border-slate-200 bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
                Key Findings
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Where the error comes from
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <FindingCard
                number="01"
                title="The entrance region costs extra pressure"
                description="While the profile develops, wall shear is higher and the core accelerates. Both take pressure that the fully developed equation doesn't count."
              />

              <FindingCard
                number="02"
                title="The extra loss stays about the same"
                description="Both straws lose about 4.7 Pa more than theory, an entrance loss coefficient of K ≈ 1.26. In the longer straw it is a smaller share of the total."
              />

              <FindingCard
                number="03"
                title="Theory holds once the flow is developed"
                description="Past about 0.4 m, the CFD pressure gradient is 35.05 Pa/m, within 0.1% of the Hagen–Poiseuille value of 35.07 Pa/m."
              />

              <FindingCard
                number="04"
                title="Short straws break the assumption"
                description="The real 12-in. straws are shorter than the entrance length, so the hand calculation underpredicts their pressure drop by about 30%."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="border-t border-slate-200 bg-slate-950 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Next Project
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              TouCan Product Design
            </h2>
          </div>

          <Link
            href="/projects/toucan"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            View Case Study
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

type ProjectImageProps = {
  src: string;
  alt: string;
  caption: string;
  dark?: boolean;
};

function ProjectImage({ src, alt, caption, dark }: ProjectImageProps) {
  return (
    <figure
      className={`overflow-hidden rounded-[1.75rem] border ${
        dark ? "border-white/10" : "border-slate-200"
      } bg-white`}
    >
      <div className="relative min-h-[360px]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <figcaption
        className={`border-t px-6 py-4 text-sm font-medium ${
          dark
            ? "border-white/10 bg-slate-900 text-slate-300"
            : "border-slate-200 bg-white text-slate-600"
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

type FindingCardProps = {
  number: string;
  title: string;
  description: string;
};

function FindingCard({ number, title, description }: FindingCardProps) {
  return (
    <article className="rounded-[1.5rem] border border-slate-200 bg-white p-6">
      <p className="text-sm font-semibold text-[#7A263A]">{number}</p>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  );
}
