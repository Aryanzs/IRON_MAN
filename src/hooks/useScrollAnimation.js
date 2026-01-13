import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useParallax = (xOffset = 0, yOffset = 0) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const tl = gsap.to(ref.current, {
      x: xOffset,
      y: yOffset,
      scrollTrigger: {
        trigger: ref.current.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    return () => {
      tl.kill();
    };
  }, [xOffset, yOffset]);

  return ref;
};

export const useFadeScale = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current.parentElement,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    tl.to(ref.current, {
      scale: 0.8,
      opacity: 0,
      y: -100,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return ref;
};