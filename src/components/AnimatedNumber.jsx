import { useEffect, useRef } from "react";
import gsap from "gsap";

function AnimatedNumber({ value }) {
  const numberRef = useRef(null);

  useEffect(() => {
    if (!numberRef.current) return;

    const counter = { value: 0 };

    const tween = gsap.to(counter, {
      value,
      duration: 1.5,
      ease: "power2.out",

      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent = `${counter.value.toFixed(2)}%`;
        }
      },
    });

    return () => tween.kill();
  }, [value]);

  return <span ref={numberRef}>0.00%</span>;
}

export default AnimatedNumber;
