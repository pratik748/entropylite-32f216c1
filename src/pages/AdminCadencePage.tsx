import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle2, Loader2, Send, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { fetchAllEntries, formatPublishDate, type CadenceEntry } from "@/data/cadence";
import { buildNextCadenceDraft } from "@/data/cadenceResearch";

function indiaDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export default function AdminCadencePage() {
  const { isAdmin, loading: checkingAdmin } = useIsAdmin();
  const [entries, setEntries] = useState<CadenceEntry[]>([]);
  const [draft, setDraft] = useState<CadenceEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const existing = await fetchAllEntries(250);
      setEntries(existing);
      setDraft(existing.some((entry) => entry.publishDate === indiaDate())
        ? null
        : buildNextCadenceDraft(existing.map((entry) => entry.concept)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the Cadence archive.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = "Cadence Editorial Desk | Entropy";
    if (isAdmin) void load();
    else if (!checkingAdmin) setLoading(false);
  }, [isAdmin, checkingAdmin, load]);

  const readiness = draft ? [
    { label: "Mathematical treatment and equations", ok: draft.mathematicalCore.length >= 2 && draft.mathematicalCore.some((s) => !!s.equation) },
    { label: "Explicit failure modes", ok: draft.failureModes.length >= 3 },
    { label: "Primary source references", ok: !!draft.sources?.length && draft.sources.every((s) => !!s.citation && /^https:\/\//.test(s.url)) },
    { label: "Mapped to EntropyLite modules", ok: !!draft.researchMeta?.modules.length },
  ] : [];
  const ready = !!draft && readiness.every((item) => item.ok);

  const publish = async () => {
    if (!draft || !ready || publishing) return;
    setPublishing(true);
    const { error: insertError } = await supabase.from("cadence_entries").insert({
      slug: draft.slug,
      publish_date: draft.publishDate,
      concept: draft.concept,
      tagline: draft.tagline,
      discipline: draft.discipline,
      read_minutes: draft.readMinutes,
      why_it_matters: draft.whyItMatters,
      inside_caption: draft.insideTheSystem.caption,
      inside_annotation: draft.insideTheSystem.annotation,
      image_url: draft.insideTheSystem.image,
      mathematical_core: draft.mathematicalCore,
      failure_modes: draft.failureModes,
      providers_used: [],
      generation_meta: {
        sources: draft.sources ?? [],
        researchMeta: draft.researchMeta ?? null,
        publicationMethod: "admin-editorial",
        aiGenerated: false,
      },
    });
    setPublishing(false);
    if (insertError) {
      toast.error(insertError.message.includes("cadence_entries_publish_date_key")
        ? "An entry has already been published for this India-local date."
        : `Publication failed: ${insertError.message}`);
      await load();
      return;
    }
    toast.success("Cadence entry published to the archive.");
    await load();
  };

  if (checkingAdmin || loading) {
    return <div className="min-h-screen bg-carbon-950 text-white flex items-center justify-center gap-2 text-white/50"><Loader2 className="h-4 w-4 animate-spin" /> Loading editorial desk…</div>;
  }

  if (!isAdmin) {
    return <div className="min-h-screen bg-carbon-950 text-white flex flex-col items-center justify-center px-6">
      <ShieldAlert className="h-7 w-7 text-white/40 mb-4" />
      <h1 className="text-xl font-semibold">Administrator access required</h1>
      <p className="text-sm text-white/45 mt-2">Cadence publishing is restricted to Entropy administrators.</p>
      <Link to="/cadence" className="mt-6 text-sm underline text-white/65">Return to Cadence</Link>
    </div>;
  }

  return <div className="min-h-screen bg-carbon-950 text-white">
    <header className="border-b border-hairline">
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/cadence" className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white"><ArrowLeft className="h-4 w-4" /> Cadence</Link>
        <span className="mkt-label text-[10px] text-white/45">ENTROPY · EDITORIAL DESK</span>
      </div>
    </header>
    <main className="max-w-5xl mx-auto px-5 py-12">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-10">
        <div>
          <p className="mkt-label text-[10px] text-white/35 mb-3">RESEARCH PUBLICATION</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Cadence Editorial Desk</h1>
          <p className="text-sm text-white/45 mt-3 max-w-2xl leading-relaxed">Review a research brief grounded in EntropyLite's implemented quantitative modules, then publish it into the existing Cadence archive. Publication is explicit; drafts are not public.</p>
        </div>
        <span className="mkt-label text-[9px] border border-hairline px-3 py-2 text-white/45">NO AI · NO EDGE FUNCTION</span>
      </div>

      {error && <div className="border border-red-900/60 bg-red-950/20 p-4 text-sm text-red-200 mb-6">{error}</div>}

      {draft ? <>
        <section className="border border-hairline bg-carbon-900 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="mkt-label text-[9px] text-white/40">DRAFT · {formatPublishDate(draft.publishDate)} · INDIA STANDARD TIME</span>
            <span className="mkt-label text-[9px] text-white/40">{draft.researchMeta?.status === "approximation" ? "IMPLEMENTATION APPROXIMATION" : "IMPLEMENTED METHOD"}</span>
          </div>
          <p className="mkt-label text-[9px] text-white/35 mb-2">{draft.discipline}</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{draft.concept}</h2>
          <p className="text-white/55 mt-3 leading-relaxed">{draft.tagline}</p>

          <div className="mt-8 border-t border-hairline pt-6">
            <h3 className="text-lg font-semibold mb-3">Why it matters</h3>
            <p className="text-sm leading-7 text-white/65 whitespace-pre-line">{draft.whyItMatters}</p>
          </div>
          <div className="mt-8 border-t border-hairline pt-6">
            <h3 className="text-lg font-semibold mb-3">Inside EntropyLite</h3>
            <p className="text-sm leading-7 text-white/65 whitespace-pre-line">{draft.insideTheSystem.annotation}</p>
            <div className="mt-4 flex flex-wrap gap-2">{draft.researchMeta?.modules.map((path) => <code key={path} className="text-[10px] px-2 py-1 border border-hairline text-white/45">{path}</code>)}</div>
          </div>
          <div className="mt-8 border-t border-hairline pt-6">
            <h3 className="text-lg font-semibold mb-4">Mathematical core</h3>
            {draft.mathematicalCore.map((section) => <div key={section.heading} className="mb-6">
              <h4 className="font-semibold text-white/85 mb-2">{section.heading}</h4>
              <p className="text-sm leading-7 text-white/60">{section.body}</p>
              {section.equation && <pre className="mt-3 bg-black/30 border border-hairline p-4 overflow-x-auto text-sm text-white/85">{section.equation}</pre>}
            </div>)}
          </div>
          <div className="mt-8 border-t border-hairline pt-6">
            <h3 className="text-lg font-semibold mb-3">Failure modes & limits</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm leading-6 text-white/60">{draft.failureModes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="mt-8 border-t border-hairline pt-6">
            <h3 className="text-lg font-semibold mb-3">Primary references</h3>
            <ul className="space-y-4">{draft.sources?.map((source) => <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-white/85 underline underline-offset-4">{source.title}</a>
              <p className="text-xs text-white/40 mt-1">{source.citation}</p>
            </li>)}</ul>
          </div>
        </section>

        <section className="mt-8 border border-hairline p-6">
          <h3 className="font-semibold mb-4">Publication checks</h3>
          <ul className="space-y-3">{readiness.map((item) => <li key={item.label} className="flex items-center gap-3 text-sm">
            <CheckCircle2 className={item.ok ? "h-4 w-4 text-emerald-400" : "h-4 w-4 text-red-400"} />
            <span className={item.ok ? "text-white/70" : "text-red-300"}>{item.label}</span>
          </li>)}</ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={publish} disabled={!ready || publishing} className="inline-flex h-11 items-center gap-2 bg-white text-carbon-950 px-5 text-sm font-semibold disabled:opacity-40">
              {publishing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Publish to Cadence
            </button>
            <span className="text-xs text-white/35">Append-only publication · existing Supabase table · admin RLS</span>
          </div>
        </section>
      </> : <section className="border border-hairline bg-carbon-900 p-8">
        <BookOpen className="h-6 w-6 text-white/40 mb-4" />
        <h2 className="text-xl font-semibold">{entries.some((entry) => entry.publishDate === indiaDate()) ? "Today's edition is already published" : "Research catalogue exhausted"}</h2>
        <p className="text-sm text-white/45 mt-2 leading-relaxed">{entries.some((entry) => entry.publishDate === indiaDate()) ? "Cadence already has an entry for the India-local publication date. The archive below is the permanent source of truth." : "All reviewed topics in the current catalogue have been published. Extend the editorial catalogue with another method before publishing more."}</p>
      </section>}

      <section className="mt-12">
        <h2 className="mkt-label text-[10px] text-white/40 mb-4">PUBLISHED ARCHIVE · {entries.length}</h2>
        <div className="border-t border-hairline">{entries.map((entry) => <div key={entry.slug} className="py-4 border-b border-hairline flex items-center justify-between gap-4">
          <div><p className="text-sm text-white/80">{entry.concept}</p><p className="text-xs text-white/35 mt-1">{formatPublishDate(entry.publishDate)} · {entry.slug}</p></div>
          <Link to={`/cadence/${entry.slug}`} className="text-xs text-white/55 underline shrink-0">View</Link>
        </div>)}</div>
      </section>
    </main>
  </div>;
}
