const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="py-10 px-4 sm:px-8 lg:px-12 border-t border-white/[0.08] bg-[#0a0c10]">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7b8494]">
        <div className="text-slate-300 font-medium">
          Joshua Johnson <span className="text-[#7b8494] font-normal">· Technical Game Designer · London</span>
        </div>
        <div>© {CURRENT_YEAR} Joshua Johnson</div>
      </div>
    </footer>
  );
}
