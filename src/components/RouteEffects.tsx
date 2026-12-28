import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { getSeo } from "@/seo";

/** Keeps the head tags and scroll position right when moving between pages without a reload. */
const RouteEffects = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", seo.robots);
    if (seo.canonical) {
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", seo.canonical);
    }
  }, [pathname]);

  useEffect(() => {
    if (navigationType === "POP") return;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, navigationType]);

  return null;
};

export default RouteEffects;
