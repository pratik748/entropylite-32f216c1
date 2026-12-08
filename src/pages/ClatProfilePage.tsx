import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CLAT_PAGE_VISIBILITY_QUERY_KEY,
  readClatPageVisibility,
} from "@/lib/clatPageVisibility";

const PAGE_TITLE = "Pratik Sehwag | AIR 63, CLAT 2026";
const PAGE_DESCRIPTION = "Official personal profile page for Pratik Sehwag, recording his All India Rank 63 achievement in CLAT 2026.";
const PAGE_URL = "https://entropylite.in/pratik-sehwag-clat-2026/";

function setMetaTag(selector: string, attributes: Record<string, string>, content: string) {
  const existing = document.head.querySelector(selector) as HTMLMetaElement | null;
  const element = existing ?? document.createElement("meta");
  const previousContent = existing?.getAttribute("content") ?? null;

  if (!existing) {
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);

  return () => {
    if (!existing) {
      element.remove();
    } else if (previousContent === null) {
      existing.removeAttribute("content");
    } else {
      existing.setAttribute("content", previousContent);
    }
  };
}

function setCanonical(url: string) {
  const existing = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  const element = existing ?? document.createElement("link");
  const previousHref = existing?.getAttribute("href") ?? null;

  if (!existing) {
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", url);

  return () => {
    if (!existing) element.remove();
    else if (previousHref === null) existing.removeAttribute("href");
    else existing.setAttribute("href", previousHref);
  };
}

function useProfileMetadata(isVisible: boolean) {
  useEffect(() => {
    const previousTitle = document.title;
    const restore: Array<() => void> = [];

    if (!isVisible) {
      document.title = "Profile unavailable | Entropy Lite";
      restore.push(setMetaTag('meta[name="robots"]', { name: "robots" }, "noindex, nofollow"));
      return () => {
        restore.reverse().forEach((fn) => fn());
        document.title = previousTitle;
      };
    }

    document.title = PAGE_TITLE;
    restore.push(setMetaTag('meta[name="description"]', { name: "description" }, PAGE_DESCRIPTION));
    restore.push(setMetaTag('meta[name="author"]', { name: "author" }, "Pratik Sehwag"));
    restore.push(setMetaTag('meta[name="robots"]', { name: "robots" }, "index, follow, max-snippet:-1, max-image-preview:large"));
    restore.push(setMetaTag('meta[property="og:type"]', { property: "og:type" }, "profile"));
    restore.push(setMetaTag('meta[property="og:title"]', { property: "og:title" }, PAGE_TITLE));
    restore.push(setMetaTag('meta[property="og:description"]', { property: "og:description" }, "Pratik Sehwag's CLAT 2026 All India Rank 63 profile."));
    restore.push(setMetaTag('meta[property="og:url"]', { property: "og:url" }, PAGE_URL));
    restore.push(setMetaTag('meta[property="og:site_name"]', { property: "og:site_name" }, "Entropy Lite"));
    restore.push(setMetaTag('meta[name="twitter:card"]', { name: "twitter:card" }, "summary"));
    restore.push(setMetaTag('meta[name="twitter:title"]', { name: "twitter:title" }, PAGE_TITLE));
    restore.push(setMetaTag('meta[name="twitter:description"]', { name: "twitter:description" }, "Pratik Sehwag's CLAT 2026 All India Rank 63 profile."));
    restore.push(setCanonical(PAGE_URL));

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.page = "clat-profile";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: "Pratik Sehwag | CLAT 2026",
      url: PAGE_URL,
      description: "Personal profile page recording Pratik Sehwag's All India Rank 63 in CLAT 2026.",
      mainEntity: {
        "@type": "Person",
        name: "Pratik Sehwag",
        url: PAGE_URL,
        award: "All India Rank 63, CLAT 2026",
      },
      publisher: { "@type": "Organization", name: "Entropy Lite", url: "https://entropylite.in/" },
    });
    document.head.appendChild(schema);
    restore.push(() => schema.remove());

    return () => {
      restore.reverse().forEach((fn) => fn());
      document.title = previousTitle;
    };
  }, [isVisible]);
}

export default function ClatProfilePage() {
  const visibility = useQuery({
    queryKey: CLAT_PAGE_VISIBILITY_QUERY_KEY,
    queryFn: readClatPageVisibility,
    retry: 1,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
  const isVisible = visibility.isFetchedAfterMount && !visibility.isError && visibility.data === true;
  const isUnavailable = visibility.isError || (visibility.isFetchedAfterMount && visibility.data === false);

  useProfileMetadata(isVisible);

  if (!isVisible) {
    return (
      <main className="clat-profile-screen" aria-live="polite">
        <section className="clat-profile-card">
          <p className="clat-profile-eyebrow">Entropy Lite</p>
          <h1 className="clat-profile-state">
            {isUnavailable ? "This profile page is currently unavailable." : "Checking page availability…"}
          </h1>
        </section>
        <style>{profileStyles}</style>
      </main>
    );
  }

  return (
    <main className="clat-profile-screen">
      <article className="clat-profile-card">
        <p className="clat-profile-eyebrow">Personal profile · CLAT 2026</p>
        <h1 className="clat-profile-name">Pratik Sehwag</h1>
        <div className="clat-profile-rank" aria-label="All India Rank 63 in CLAT 2026">
          <strong>AIR 63</strong>
          <span>Common Law Admission Test (CLAT) 2026</span>
        </div>
        <p className="clat-profile-statement">
          Pratik Sehwag achieved All India Rank 63 in CLAT 2026. This page serves as a concise, publicly accessible reference to that achievement.
        </p>
        <footer className="clat-profile-footer">
          Published by <a href="https://entropylite.in/">Entropy Lite</a>.
        </footer>
      </article>
      <style>{profileStyles}</style>
    </main>
  );
}

const profileStyles = `
  .clat-profile-screen { color-scheme: light; min-height: 100vh; display: grid; place-items: center; padding: 32px 20px; color: #171717; background: #f7f7f5; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  .clat-profile-screen, .clat-profile-screen * { box-sizing: border-box; }
  .clat-profile-card { width: min(100%, 760px); padding: clamp(28px, 6vw, 60px); border: 1px solid #e7e7e3; border-radius: 18px; background: #fff; }
  .clat-profile-eyebrow { margin: 0 0 22px; color: #73736d; font-size: 12px; font-weight: 650; letter-spacing: .14em; text-transform: uppercase; }
  .clat-profile-name { margin: 0; font-size: clamp(34px, 7vw, 58px); line-height: 1.04; letter-spacing: -.055em; font-weight: 650; }
  .clat-profile-rank { display: inline-block; margin-top: 30px; padding: 15px 18px; border: 1px solid #deded8; border-radius: 12px; background: #fafaf8; }
  .clat-profile-rank strong { display: block; font-size: clamp(28px, 5vw, 42px); letter-spacing: -.04em; }
  .clat-profile-rank span { display: block; margin-top: 4px; color: #686861; font-size: 13px; }
  .clat-profile-statement { max-width: 570px; margin: 30px 0 0; color: #4c4c47; font-size: 17px; line-height: 1.75; }
  .clat-profile-footer { margin-top: 46px; padding-top: 18px; border-top: 1px solid #ededeb; color: #777770; font-size: 12px; }
  .clat-profile-footer a { color: inherit; text-underline-offset: 3px; }
  .clat-profile-state { margin: 0; font-size: clamp(22px, 5vw, 32px); line-height: 1.2; letter-spacing: -.035em; font-weight: 600; }
`;