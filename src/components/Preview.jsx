export default function Preview({ id, title }) {
  return (
    <div
      id={id}
      className="fixed inset-0 bg-black/80 backdrop-blur-md opacity-0 pointer-events-none p-[8vw] grid place-items-center transition-opacity duration-300"
    >
      <div className="w-full text-center">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl">{title}</h2>
          <button className="text-white" onClick={() => {
            const el = document.getElementById(id);
            if (!el) return;
            el.style.opacity = 0;
            el.style.pointerEvents = "none";
          }}>Close ×</button>
        </div>

        <p className="opacity-60">Preview content goes here…</p>
      </div>
    </div>
  );
}
