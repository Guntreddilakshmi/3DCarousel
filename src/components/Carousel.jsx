import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Carousel({ images }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const carousel = ref.current;
    const cells = [...carousel.children];
    const count = images.length || 1;
    const angle = 360 / count;

    // Adjust carousel radius for medium images
    const radius = 350;

    cells.forEach((cell, index) => {
      gsap.set(cell, {
        rotationY: index * angle,
        transformOrigin: `50% 50% ${-radius}px`,
        z: radius,
      });
    });
  }, [images]);

  return (
    <div
      ref={ref}
      className="absolute w-[280px] h-[360px] top-1/2 left-1/2
                 -translate-x-1/2 -translate-y-1/2 transform-style-3d"
      style={{ perspective: 1200 }}
    >
      {images.map((img, i) => (
        <div
          key={i}
          className="absolute w-[220px] h-[290px] left-1/2 -translate-x-1/2"
        >
          <div className="w-full h-full overflow-hidden rounded-sm shadow-2xl">
            <img
              src={img}
              alt={`slide-${i}`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
