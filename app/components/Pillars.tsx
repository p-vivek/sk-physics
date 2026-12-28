import {
  Hotel,
  LibraryBig,
  GraduationCap,
  Brain,
} from "lucide-react";

const pillars = [
  {
    number: "PILLAR 01",
    title: "HOSTEL & IN-HOUSE RESIDENCY",
    description:
      "Separate Boys & Girls blocks, disciplined schedules, & daily faculty doubt labs.",
    icon: Hotel,
  },
  {
    number: "PILLAR 02",
    title: "24/7 DEDICATED LIBRARY",
    description:
      "Peaceful self-study desks, rich reference archives (Irodov, Krotov, HC Verma).",
    icon: LibraryBig,
  },
  {
    number: "PILLAR 03",
    title: "COMPETITIVE & BOARD RIGOR",
    description:
      "Targeted preparations for JEE Main & Advanced, NEET-UG, and Physics Olympiads.",
    icon: GraduationCap,
  },
  {
    number: "PILLAR 04",
    title: "CAREER COUNSELLING",
    description:
      "1-on-1 strategic roadmap & mental resilience mentorship directly by Lead Faculty.",
    icon: Brain,
  },
];

export default function Pillars() {
  return (
    <section
      id="pillarsSection"
      className="grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {pillars.map((pillar) => {
        const Icon = pillar.icon;

        return (
          <a
            key={pillar.number}
            href="/counselling"
            className="flex flex-col justify-between space-y-3 border border-white/10 bg-[#1c1b1d]/60 p-3.5 transition hover:border-[#adc6ff]/50"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#adc6ff]">
              <span>{pillar.number}</span>
              <Icon size={18} />
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white transition hover:text-[#adc6ff]">
                {pillar.title}
              </h3>

              <p className="mt-1 font-mono text-[11px] text-white/70">
                {pillar.description}
              </p>
            </div>
          </a>
        );
      })}
    </section>
  );
}