# Cadence Editorial Standard

## Purpose

Cadence is Entropy's quantitative research publication. It is not a daily trivia feed, a marketing blog, an AI-generated summary stream, or a claim that every method in the literature is deployed in production.

Every note must connect a technically meaningful method to a real EntropyLite implementation or clearly label it as an approximation or research extension.

## Required structure

1. **Problem statement.** Identify the modelling or engineering problem and why it matters to portfolio construction, risk, execution, inference or validation.
2. **Formal treatment.** Define notation, units, assumptions, equations and relevant parameter restrictions. Distinguish estimators from population quantities and model outputs from observed facts.
3. **Implementation map.** Cite exact repository paths and describe what the current code actually implements. Do not infer implementation from a roadmap or comment alone.
4. **Validation contract.** State the tests, diagnostics, out-of-sample comparisons and invariants required before operational use.
5. **Failure modes.** Include at least three concrete failure modes, including data, estimation, model and operational risks where relevant.
6. **Primary references.** Prefer original papers, official technical documents and publisher/author versions. Include full bibliographic citations and stable DOI or canonical URLs. Do not attach a loosely matched paper discovered by fuzzy search.
7. **Status.** Label each method as implemented, approximation or research extension. Never describe an approximation as the canonical model.

## Research integrity

- Do not fabricate results, performance, sample sizes, benchmarks, tests or production traces.
- Do not claim a method is validated merely because source code or a unit test exists.
- Separate mathematical identity, statistical assumptions, numerical implementation and empirical performance.
- Explain when a formula is a special case (for example, continuous versus discrete loss distributions).
- Report units, horizon, sample window, data timestamp and parameter conventions when they affect interpretation.
- Preserve contradictory evidence and limitations rather than forcing a positive conclusion.
- Use no AI-generated claims in the publication pipeline. Research content is maintained as reviewed source material.
- Source metadata must be curated and linked to the exact paper used. Search-result pages are not primary citations.

## Publication controls

Cadence entries are immutable after publication. A correction should be a new, explicitly versioned entry or a separately reviewed correction record; do not silently overwrite the original evidence trail.

The editorial desk creates a deterministic draft from the curated catalogue. An authenticated administrator reviews the complete draft and publishes it through the existing `cadence_entries` table. The database policy is append-only and checks `public.is_admin()`. Public readers remain read-only.

No new Edge Function, model credential, external database, scheduler, or service is required. The only database change is an INSERT policy for administrators on the existing Cadence table. Apply the migration through the repository's normal Supabase migration process before using the publish control.

## Current catalogue scope

The initial catalogue covers methods represented in the repository:
- Covariance shrinkage and covariance conditioning
- EWMA / DCC-lite dynamic correlation, with the approximation boundary explicit
- HRP and Black–Litterman portfolio construction
- PBO, DSR and data-snooping controls
- Peaks-over-threshold extreme-value risk
- Proper scoring rules and probability calibration

This catalogue is a starting editorial queue, not a claim that the entire Entropy research programme has been covered.
