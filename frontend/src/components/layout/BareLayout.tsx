import { Outlet } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

export default function BareLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}