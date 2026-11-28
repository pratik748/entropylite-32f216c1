import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { ArrowRight, Clock, Loader2 } from "lucide-react";
import PublicNav from "@/components/PublicNav";
import SiteFooter from "@/components/marketing/SiteFooter";
import { PageHeader } from "@/components/marketing/Section";
import { fetchAllEntries, formatPublishDate, type CadenceEntry } from "@/data/cadence";
import { buildCadenceCatalogue } from "@/data/cadenceResearch";

export default function CadencePage() {
  const navigate = useNavigate();
  const { isAdmin } = useIsAdmin();
  const [entries, setEntries] = useState<CadenceEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Cadence | Entropy, daily research on the math behind the system";
    const meta = document.querySelector('meta[name="description"]');
    if (meta)
      meta.setAttribute(
        "content",
        "A daily research brief from Entropy. One quantitative concept, its mathematical structure, limitations and source trail.",
      );

    let cancelled = false;
    (async () => {
      try {
        const list = await fetchAllEntries();
        if (cancelled) return;
        setEntries(list.length > 0 ? list : buildCadenceCatalogue());
        setLoading(false);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load Cadence");
          setLoading(false);
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const today = entries[0];
  const archive = entries.slice(1);

  return (
    <div className="site-public min-h-screen bg-carbon-950 text-white">
      <PublicNav />

      <PageHeader
        label="Cadence · Quantitative research archive"
        title={
          <>
            One concept.
            <br />
            <span className="text-white/40">Methods under examination.</span>
          </>
        }
        lede="An editorial research archive built around the quantitative methods implemented in EntropyLite. When the database archive is empty, six source-controlled research briefs remain available as a clearly labelled catalogue. Persisted editions appear here after explicit editorial publication."
      />

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {isAdmin && <div className="mb-8 flex justify-end"><Link to="/admin/cadence" className="mkt-label text-[10px] border border-hairline px-4 py-2 text-white/55 hover:text-white hover:border-white/35">Editorial desk →</Link></div>}
        <div className="lg:max-w-3xl">
          {loading && (
            <div className="flex items-center gap-2 text-white/40 mkt-num text-sm py-12">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading entries…
            </div>
          )}

          {!loading && error && (
            <div className="border border-hairline bg-carbon-900 p-6 mkt-num text-sm text-white/55">
              Could not load Cadence: {error}
            </div>
          )}

          {!loading && !error && entries.length === 0 && (
            <div className="border border-hairline bg-carbon-900 p-8">
              <p className="mkt-label text-[10px] text-white/35 mb-4">
                No published entries yet
              </p>
              <p className="text-[14.5px] text-white/55 leading-relaxed">
                The Cadence archive is empty. Research notes appear here after editorial review and publication through Entropy’s existing administrative workflow.
              </p>
            </div>
          )}

          {!loading && today && (
            <section className="mb-16">
              <button
                onClick={() => navigate(`/cadence/${today.slug}`)}
                className="group block w-full text-left border border-hairline hover:border-white/35 transition-colors duration-150 ease-out p-7 sm:p-10 bg-carbon-900"
              >
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                  <span className="mkt-label text-[9px] bg-white text-carbon-950 px-2.5 py-1.5">
                    {today.researchMeta?.editorialVersion === "2.1-catalogue" ? "Research catalogue · reviewed brief" : `Latest · ${formatPublishDate(today.publishDate)}`}
                  </span>
                  <span className="mkt-label text-[9px] text-white/35">{today.discipline}</span>
                </div>
                <h2 className="text-2xl sm:text-[30px] font-semibold tracking-tight mb-3 leading-tight text-white">
                  {today.concept}
                </h2>
                <p className="text-[15px] text-white/50 mb-6 leading-relaxed max-w-2xl">{today.tagline}</p>
                <div className="flex items-center gap-5 mkt-label text-[9px] text-white/35">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3 w-3" /> {today.readMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white">
                    Read entry <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </button>
            </section>
          )}

          {!loading && archive.length > 0 && (
            <section>
              <p className="mkt-label text-[10px] text-white/35 mb-6">Research archive</p>
              <ul className="border-t border-hairline">
                {archive.map((entry, i) => (
                  <li key={entry.slug}>
                    <button
                      onClick={() => navigate(`/cadence/${entry.slug}`)}
                      className="group grid grid-cols-[48px_1fr] gap-4 w-full text-left py-6 border-b border-hairline hover:bg-carbon-900 transition-colors duration-150 ease-out px-2 -mx-2"
                    >
                      <span className="mkt-label text-[9px] text-white/25 mt-1.5">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-baseline justify-between gap-4 mb-1.5">
                          <h4 className="text-[16px] font-semibold tracking-tight text-white group-hover:text-white/80 transition-colors duration-150 ease-out">
                            {entry.concept}
                          </h4>
                          <span className="mkt-label text-[9px] text-white/35 shrink-0">
                            {entry.researchMeta?.editorialVersion === "2.1-catalogue" ? "Catalogue" : formatPublishDate(entry.publishDate)}
                          </span>
                        </div>
                        <p className="text-[13px] text-white/50 leading-relaxed mb-2">{entry.tagline}</p>
                        <p className="mkt-label text-[8px] text-white/30">
                          {entry.discipline} · {entry.readMinutes} min
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-16 pt-8 border-t border-hairline">
            <p className="text-[12px] text-white/40 leading-relaxed">
              Cadence documents the methods behind EntropyLite with primary references, implementation context and explicit failure modes. Source-controlled catalogue briefs are distinguished from editions persisted through the append-only editorial publication workflow. No AI provider is required.
            </p>
            {entries.length > 0 && (
              <p className="mkt-label text-[8px] text-white/25 mt-4">
                {entries[0].researchMeta?.editorialVersion === "2.1-catalogue" ? "Six source-controlled research briefs · database archive not yet populated" : `Latest publication: ${formatPublishDate(entries[0].publishDate)}`}
              </p>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
