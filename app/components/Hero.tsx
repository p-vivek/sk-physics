import Image from "next/image";

export default function Hero() {
  return (
    <main
      id="home"
      className="mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-between px-6 py-6 md:px-12 lg:py-8"
    >
      <div className="grid grid-cols-1 items-center gap-4 pb-5 md:grid-cols-12">

        <div className="flex flex-col gap-1 md:col-span-6">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#adc6ff]">
            S.K. — Academic Merit Archive
          </span>

          <p className="text-sm font-light tracking-wide text-white/90">
            S.K. & Faculty Team • 15+ Yrs Academic Excellence
          </p>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-widest text-white/70 md:col-span-6 md:text-right">
          CAMPUS & HOSTEL FACILITY
          <span className="block text-[#adc6ff] md:inline">
            {" "}• WARD 5, GODAWAL ROAD, BEOHARI
          </span>
        </div>
      </div>

      <div className="relative my-auto w-full overflow-hidden rounded-sm border border-white/15">

        <div className="relative h-[480px] w-full sm:h-[573px] 2xl:h-[655px]">

          <Image
            src="/images/hero.jpeg"
            alt="SK Physics campus students and faculty"
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-[0.85] contrast-[1.08] transition-transform duration-1000 hover:scale-[1.02]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#131315] via-black/55 to-black/30" />

          <div className="absolute right-6 top-6 hidden w-[320px] border border-white/20 bg-[#1c1b1d]/90 p-2.5 shadow-2xl backdrop-blur-md sm:block">

            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/hero.jpeg"
                alt="SK hostel mentorship session"
                fill
                className="object-cover object-top"
              />

              <span className="absolute left-2 top-2 border border-white/10 bg-black/75 px-2 py-1 font-mono text-[9px] uppercase text-[#adc6ff]">
                CAMPUS RESIDENCE
              </span>
            </div>

            <div className="flex justify-between pt-2 font-mono text-[10px] uppercase text-white/85">
              <span>ON-SITE SK HOSTEL & LAB</span>
              <span className="text-[#adc6ff]">ACADEMIC COMPLEX</span>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-6 md:p-10">

            <div className="max-w-4xl space-y-3">

              <span className="inline-flex border border-[#adc6ff]/30 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#adc6ff]">
                FOUNDATION • JEE • NEET • CBSE BOARDS
              </span>

              <h1 className="text-3xl font-black uppercase leading-[0.95] tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl">
                RIGOROUS RIGS, SHARP MINDS, PROVEN RANKS.
              </h1>

              <p className="max-w-3xl font-mono text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
                Empowering students with deep conceptual physics,
                daily practice problems, round-the-clock hostel
                mentoring, and dedicated library immersion under
                the direct guidance of Er. S.K.
              </p>

            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">

              <a
                href="/courses"
                className="bg-[#adc6ff] px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[#002e6a] transition hover:bg-white"
              >
                EXPLORE COURSES & BATCHES →
              </a>

              <a
                href="#pillarsSection"
                className="border border-white/30 bg-black/70 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white transition hover:border-[#adc6ff] hover:text-[#adc6ff]"
              >
                COUNSELLING & ADMISSIONS
              </a>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}