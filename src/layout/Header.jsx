export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full flex justify-between px-8 py-5 z-50 text-white text-sm tracking-widest">
      <div className="select-none">ON–SCROLL 3D CAROUSEL</div>
      <nav className="flex gap-8 select-none">
        <span className="cursor-pointer hover:opacity-60">ARTICLE</span>
        <span className="cursor-pointer hover:opacity-60">CODE</span>
        <span className="cursor-pointer hover:opacity-60">ALL DEMOS</span>
      </nav>
    </header>
  );
}
