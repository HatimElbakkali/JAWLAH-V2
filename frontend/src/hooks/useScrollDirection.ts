import { useEffect, useRef, useState } from "react";

export function useScrollDirection(threshold = 10) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      if (y < 5) {
        setHidden(false);
      } else if (Math.abs(y - lastY.current) > threshold) {
        setHidden(y > lastY.current);
      }

      lastY.current = y;
    };
    
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return hidden;
}