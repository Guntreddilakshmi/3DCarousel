import Carousel from "./Carousel";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Scene({ title, images, previewId }) {
  const ref = useRef(null);
  const carouselRef = useRef(null);

  useEffect(() => {
    const el = ref.current;

    // lift (parallax) while the section scrolls through viewport
    gsap.to(el, {
      y: -120,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Title in animation
    gsap.fromTo(
      el.querySelector(".scene-title"),
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1,
        scrollTrigger: { trigger: el, start: "top 85%" },
      }
    );

    // Slight carousel rotation based on scroll position:
    const carousel = el.querySelector("[data-carousel]");
    if (carousel) {
      gsap.to(carousel, {
        rotationY: "+=45",
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section ref={ref} className="scene h-screen flex items-center justify-center relative">
      <h2
        className="scene-title absolute top-[64%] text-2xl md:text-3xl font-light tracking-widest z-20 text-white"
        onClick={() => {
          const el = document.getElementById(previewId);
          if (!el) return;
          el.style.opacity = 1;
          el.style.pointerEvents = "auto";
        }}
      >
        {title}
      </h2>

      <div data-carousel style={{ transformStyle: "preserve-3d" }}>
        <Carousel images={images} />
      </div>
    </section>
  );
}
