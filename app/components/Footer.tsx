export default function Footer() {
  return (
    <footer className="relative z-20 w-full border-t border-white/10 bg-[#131315] px-6 py-3.5 font-mono text-[11px] text-white/60 md:px-12">

      <div className="mx-auto flex max-w-[1920px] flex-col items-center justify-between gap-4 md:flex-row">

        <div className="flex flex-wrap items-center gap-4 tracking-wider">

          <span>
            <strong className="font-normal text-white">
              CAMPUS DESK:
            </strong>{" "}
            +91 99819 33791
          </span>

          <span className="text-white/20">•</span>

          <span>
            <strong className="font-normal text-white">
              HOSTEL WARDEN:
            </strong>{" "}
            24/7 ON-PREMISE
          </span>

          <span className="text-white/20">•</span>

          <span>
            <strong className="font-normal text-white">
              TIMING:
            </strong>{" "}
            06:00 AM – 11:00 PM
          </span>

        </div>

        <div className="flex flex-wrap items-center gap-5 text-[10px] uppercase tracking-widest">

          <a href="/curriculum" className="hover:text-[#adc6ff]">
            Curriculum PDF
          </a>

          <a href="/hostel" className="hover:text-[#adc6ff]">
            Hostel Rules
          </a>

          <a href="/admissions" className="hover:text-[#adc6ff]">
            Admissions
          </a>

          <span>© 2026 SK PHYSICS ACADEMY</span>

        </div>
      </div>
    </footer>
  );
}