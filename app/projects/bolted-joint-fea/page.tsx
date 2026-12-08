import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Bolted Joint FEA" };

const projectDetails = [
  {
    label: "Project Type",
    value: "Mechanical Design FE Project, Virginia Tech (Fall 2026)",
  },
  {
    label: "Role",
    value: "Solo: modeling, analysis, validation and report",
  },
  {
    label: "Tools",
    value: "Ansys Mechanical 2025 R2, Excel",
  },
  {
    label: "Focus",
    value: "Preloaded bolted joint validated against lab data",
  },
];

const modelItems = [
  "1/4-20 × 3 in. brass hex cap screw clamping two 2 × 2 in. aluminum 6061-T6 plates, with a washer, load washer and nut",
  "Preload of 680 lbf, the value measured in the lab, applied as a locked bolt pretension",
  "External load ramped from 0 to 2,000 lbf on the top plate's outer ring with the bottom plate fixed, matching how the Instron pulled on the joint",
  "Plate-to-plate interface modeled as frictional contact (μ = 0.2) so it can open; the other interfaces are bonded since they stay in compression",
  "Mesh refined to 0.035 in. on the bolt and hardware, 86,269 nodes, under the 128k-node student limit",
];

const convergence = [
  { size: "0.06 in", nodes: "29,192", c: "0.00635", change: "—" },
  { size: "0.045 in", nodes: "49,820", c: "0.00633", change: "+0.34%" },
  { size: "0.035 in", nodes: "86,269", c: "0.00630", change: "+0.09%" },
];

const validation = [
  { label: "Separation load P0", fe: "684 lbf", hand: "728 lbf", note: "6% apart" },
  { label: "Bolt + member shortening at preload", fe: "4.15 × 10⁻³ in", hand: "3.83 × 10⁻³ in", note: "8% apart" },
  { label: "Joint constant C", fe: "0.0063", hand: "0.066", note: "Load path differs" },
];

export default function BoltedJointFeaPage() {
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
              Finite Element Analysis Case Study
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Bolted Joint FEA
            </h1>

            <p className="mt-4 text-2xl font-medium text-slate-600">
              An Ansys model of a preloaded bolted joint, checked against
              hand calculations and my own lab test data.
            </p>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              In lab, we preloaded a bolted joint and pulled it apart on an
              Instron. I rebuilt that joint in Ansys Mechanical to see how the
              external load splits between the bolt and the plates, when the
              plates separate, and whether the bolt yields, then compared the
              results with Shigley&apos;s hand method and the lab data.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                "Ansys Mechanical",
                "Contact Modeling",
                "Bolt Pretension",
                "Mesh Convergence",
                "Plasticity",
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
              <div className="relative min-h-[460px]">
                <Image
                  src="/images/bolted-joint/loads-supports.png"
                  alt="Bolted joint model in Ansys with bolt pretension, fixed support and 2,000 lbf load"
                  fill
                  priority
                  className="object-contain p-4"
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

      {/* Model */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              The Model
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Rebuilding the lab joint
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Not every dimension was measured in lab, so the plates, washers
              and hardware use standard sizes and datasheet values. Materials
              come from the lab handout: brass hardware, aluminum plates and a
              stainless steel load washer.
            </p>

            <div className="mt-8 space-y-5">
              {modelItems.map((item) => (
                <div key={item} className="flex gap-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#7A263A]" />
                  <p className="leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <ProjectImage
            src="/images/bolted-joint/mesh-section.png"
            alt="Section view of the bolted joint mesh"
            caption="Section view of the mesh: 0.035 in. elements on the hardware, 0.1 in. on the plates"
          />
        </div>
      </section>

      {/* Mesh convergence */}
      <section className="border-y border-slate-200 bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              Mesh Convergence
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Refining until the answer stops moving
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              I solved the model at three element sizes. Joint stiffness, the
              joint constant and the average bolt stress all leveled off by
              0.035 in. The peak stress at the sharp nut-entry corner kept
              climbing, which is a stress singularity from the unfilleted
              geometry, not a real value.
            </p>

            <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Element size</th>
                    <th className="px-4 py-3">Nodes</th>
                    <th className="px-4 py-3">C (FE)</th>
                    <th className="px-4 py-3">Stiffness change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {convergence.map((row) => (
                    <tr key={row.size}>
                      <td className="px-4 py-3 font-medium">{row.size}</td>
                      <td className="px-4 py-3">{row.nodes}</td>
                      <td className="px-4 py-3">{row.c}</td>
                      <td className="px-4 py-3">{row.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ProjectImage
            src="/images/bolted-joint/mesh-convergence.png"
            alt="Joint stiffness versus number of nodes"
            caption="Joint stiffness (bolt adjustment at preload) versus node count"
          />
        </div>
      </section>

      {/* Load sharing */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              Elastic Results
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              The plates carry the load until they separate
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Below about 684 lbf, the external load mostly relieves the
              clamping pressure between the plates, and the bolt load barely
              moves from its 680 lbf preload. The interface opens from the
              outer edge inward. Once it separates, the bolt carries the full
              external load, reaching about 63 ksi in the shank at 2,000 lbf.
            </p>
          </div>

          <div className="mt-14">
            <ProjectImage
              src="/images/bolted-joint/bolt-load-chart.png"
              alt="Bolt working load versus external load, FE and hand calculation"
              caption="Bolt load vs. external load: FE (with and without friction) and the Shigley hand calculation"
              wide
            />
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <ProjectImage
              src="/images/bolted-joint/interface-pressure.png"
              alt="Normal stress on the plate interface at preload"
              caption="Clamping pressure on the plate interface at preload, highest at the hole"
            />

            <ProjectImage
              src="/images/bolted-joint/bolt-stress-2000.png"
              alt="Bolt von Mises stress at 2,000 lbf"
              caption="Bolt von Mises stress at 2,000 lbf (elastic)"
            />
          </div>
        </div>
      </section>

      {/* Plastic */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rose-300">
              Plastic Analysis
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Does the bolt keep its preload?
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Brass yield strength varies, so I ran an elastic-plastic bolt at
              50 ksi and 65 ksi, loaded it to 2,000 lbf and unloaded it. At 50
              ksi the whole shank yields and the joint loses all of its
              preload. At 65 ksi only the corners yield slightly, and 98.7% of
              the preload remains.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <ProjectImage
              src="/images/bolted-joint/plastic-strain-50ksi.png"
              alt="Equivalent plastic strain at 2,000 lbf with 50 ksi yield"
              caption="Sy = 50 ksi: the entire shank yields (max strain 0.348)"
              dark
            />

            <ProjectImage
              src="/images/bolted-joint/plastic-strain-65ksi.png"
              alt="Equivalent plastic strain at 2,000 lbf with 65 ksi yield"
              caption="Sy = 65 ksi: local yielding at the corners only (max strain 0.0021)"
              dark
            />
          </div>

          <div className="mt-6">
            <ProjectImage
              src="/images/bolted-joint/load-unload-chart.png"
              alt="Bolt load during loading and unloading for both yield strengths"
              caption="Loading and unloading: the 50 ksi bolt ends at zero preload, the 65 ksi bolt keeps 671 lbf"
              dark
              wide
            />
          </div>
        </div>
      </section>

      {/* Validation */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7A263A]">
              Validation
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              FE vs. hand calculation vs. lab
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Stiffness and separation load agree with Shigley&apos;s method
              within 8%. The joint constant is about 10 times lower in the FE
              model because Shigley assumes the load enters right under the
              bolt head, while here it is applied to the plates, so most of it
              relieves clamping pressure instead of reaching the bolt.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-slate-200">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Quantity</th>
                  <th className="px-6 py-4">FE</th>
                  <th className="px-6 py-4">Hand calc</th>
                  <th className="px-6 py-4">Difference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {validation.map((row) => (
                  <tr key={row.label}>
                    <td className="px-6 py-5 font-medium text-slate-950">{row.label}</td>
                    <td className="px-6 py-5">{row.fe}</td>
                    <td className="px-6 py-5">{row.hand}</td>
                    <td className="px-6 py-5 font-semibold text-[#7A263A]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            Against the lab: the 50 ksi model leaves the bolt permanently
            stretched 0.72 in., but the Instron only moved 0.036 in. The lab
            bolt behaved much more like the 65 ksi case.
          </p>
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
                What the model showed
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <FindingCard
                number="01"
                title="Keep the load below separation"
                description="Past about 684 lbf the plates open and the bolt carries everything. A joint should be designed to stay below that load, or preloaded higher."
              />

              <FindingCard
                number="02"
                title="Where the load enters matters"
                description="Applying the load to the plates instead of under the bolt head cut the joint constant by a factor of 10 compared with the textbook method."
              />

              <FindingCard
                number="03"
                title="Bolt strength decides preload loss"
                description="A 50 ksi bolt lost all of its preload after one 2,000 lbf cycle. A 65 ksi bolt lost only 1.3%, closer to what the lab showed."
              />

              <FindingCard
                number="04"
                title="Peak stresses need judgment"
                description="The corner peak kept rising with mesh refinement because the model has no fillets or threads. Average shank stress is the number to design with."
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
              CFD Straw Flow
            </h2>
          </div>

          <Link
            href="/projects/cfd-straw-flow"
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
  wide?: boolean;
};

function ProjectImage({ src, alt, caption, dark, wide }: ProjectImageProps) {
  return (
    <figure
      className={`overflow-hidden rounded-[1.75rem] border ${
        dark ? "border-white/10" : "border-slate-200"
      } bg-white`}
    >
      <div className={`relative ${wide ? "aspect-[2/1]" : "min-h-[380px]"}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain p-4"
          sizes={wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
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
