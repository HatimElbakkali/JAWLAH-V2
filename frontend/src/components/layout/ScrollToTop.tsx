import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export default function ScrollToTop() {
  const { key, hash } = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    if (type === "POP" || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key, hash, type]);

  return null;
}