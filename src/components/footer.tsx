export const Footer = () => {
  return (
    <footer className="relative w-screen overflow-hidden bg-blue-200 py-14 text-blue-50">
      <div className="aurora-orb aurora-orb-2 bottom-[-6rem] left-1/2 opacity-25" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-300/60 to-transparent" />

      <div className="relative container mx-auto flex flex-col items-center gap-2 px-8">
        <p className="font-general text-sm tracking-[0.32em] uppercase">Aura</p>
        <p className="text-xs text-white/45">
          A living universe of play. &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};
