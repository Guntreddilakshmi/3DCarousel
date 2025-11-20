import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollSmoother from "gsap/ScrollSmoother";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Scene from "./components/Scene";
import Preview from "./components/Preview";

/* IMPORT YOUR IMAGES FROM src/assets (these must exist) */
import img1 from "./assets/img1.webp";
import img2 from "./assets/img2.webp";
import img3 from "./assets/img3.webp";
import img4 from "./assets/img4.webp";

import img13 from "./assets/img13.webp";
import img14 from "./assets/img14.webp";
import img15 from "./assets/img15.webp";
import img16 from "./assets/img16.webp";

import img25 from "./assets/img25.webp";
import img26 from "./assets/img26.webp";
import img27 from "./assets/img27.webp";
import img28 from "./assets/img28.webp";


gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function App() {
  useEffect(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.6,
      effects: true,
    });

    // small fade/scale in for each scene as it enters:
    gsap.utils.toArray(".scene").forEach((scene) => {
      gsap.fromTo(
        scene,
        { autoAlpha: 0, scale: 0.95 },
        {
          autoAlpha: 1, scale: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: scene,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <div id="smooth-wrapper" className="bg-black min-h-screen text-white">
      <Header />

      <div id="smooth-content">
        <Scene title="HAUTE COUTURE NIGHTS — PARIS" images={[img1, img2, img3, img4]} previewId="preview-1" />
        <Scene title="VOGUE EVOLUTION — NEW YORK CITY" images={[img13, img14, img15, img16]} previewId="preview-2" />
        <Scene title="GLAMOUR IN THE DESERT — DUBAI" images={[img25, img26, img27, img28]} previewId="preview-3" />

        <Preview id="preview-1" title="Haute Couture Nights — Paris" />
        <Preview id="preview-2" title="Vogue Evolution — New York City" />
        <Preview id="preview-3" title="Glamour in the Desert — Dubai" />
      </div>

      <Footer />
    </div>
  );
}
