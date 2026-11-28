/**
 * Deterministic browser-side Cadence research. No model, secrets, Edge Function,
 * backend write, or new infrastructure is used.
 */
import type { CadenceEntry, CadenceSource } from "@/data/cadence";

type Topic = {
  key: string; concept: string; discipline: string; tagline: string; wiki: string;
  why: string; inside: string; heading: string; body: string; equation: string; failures: string[];
};

const TOPICS: Topic[] = [
  {
    key: "ledoit-wolf", concept: "Ledoit–Wolf Covariance Shrinkage",
    discipline: "High-Dimensional Statistics · Portfolio Construction",
    tagline: "A covariance matrix can be invertible and still be dangerously wrong.",
    wiki: "Shrinkage (statistics)",
    why: "Portfolio optimisers invert covariance estimates and can amplify small estimation errors into large positions. When the number of assets is not small relative to the available observations, the sample covariance matrix is noisy, particularly in its smallest eigenvalues. Ledoit–Wolf shrinkage blends the sample estimate with a structured target, trading some bias for a reduction in estimation variance. The method is useful in high-dimensional portfolio construction, risk attribution and correlated simulation. It does not reveal the true dependence structure: the target is a modelling choice, and the estimator remains exposed to serial dependence, heavy tails and structural breaks. The practical question is not whether the matrix is mathematically valid, but whether its estimation error remains controlled when downstream optimisation uses it.",
    inside: "In EntropyLite, covariance estimation belongs upstream of portfolio construction and correlated-risk simulation. A research record should expose the sample window, asset count, shrinkage intensity, target matrix and eigenvalue spectrum. Downstream components should consume a versioned estimate rather than silently recomputing their own. This note describes the method and its architectural relevance; it does not claim a live production run used this estimate.",
    heading: "The shrinkage estimator",
    body: "S is the sample covariance matrix, F is a structured target and δ is the shrinkage intensity. At δ = 0 the estimate is the raw sample covariance; at δ = 1 it is the target. Ledoit–Wolf estimates δ to reduce expected squared estimation error under its assumptions. The target is a modelling choice, not a discovered truth. The objective is improved out-of-sample estimation, not a smoother-looking matrix.",
    equation: "Σ̂ = (1 − δ) S + δ F,   0 ≤ δ ≤ 1",
    failures: ["A misspecified target introduces systematic bias; shrinkage cannot rescue an inappropriate dependence model.", "Serial dependence, heavy tails and structural breaks can invalidate the nominal estimation assumptions.", "A stable covariance estimate does not guarantee stable weights when expected returns or constraints are unstable."]
  },
  {
    key: "hmm-regimes", concept: "Hidden Markov Models for Regime Detection",
    discipline: "Stochastic Processes · State-Space Models",
    tagline: "The regime is latent; its probability is an estimate.",
    wiki: "Hidden Markov model",
    why: "A market can exhibit materially different return and volatility behaviour across time. An unconditional distribution averages those states together and can understate transition risk. A Hidden Markov Model represents observations as emissions from an unobserved discrete state process. It estimates transition probabilities and state-conditional emission parameters, then computes filtered probabilities for the current state. Those probabilities can provide conditional context for risk limits, allocation and strategy evaluation. They are not labels supplied by the market. A model that identifies regimes retrospectively may be much less useful in real time. The distinction between filtered probabilities, which use information available up to the present, and smoothed probabilities, which also use future observations, is critical.",
    inside: "In EntropyLite, regime probabilities should be displayed with the observation window, feature definition, transition matrix, emission assumptions and whether the output is filtered or smoothed. Downstream decisions must consume the filtered distribution available at decision time. A regime label without probability, model version and timestamp is not an adequate research record.",
    heading: "Filtering the latent state",
    body: "zₜ is the hidden state and xₜ is the observed feature vector. The transition term propagates the previous filtered state distribution; the emission likelihood updates it using the new observation. Normalisation makes probabilities sum to one. The recursion is causal when parameters are estimated only from data available at the time. Estimating parameters on the full sample can still leak future information into historical probabilities.",
    equation: "P(zₜ=j | x₁:ₜ) ∝ p(xₜ | zₜ=j) Σᵢ P(zₜ=j | zₜ₋₁=i) P(zₜ₋₁=i | x₁:ₜ₋₁)",
    failures: ["The number of states is a modelling choice; extra states can fit noise and create unstable interpretations.", "Gaussian emissions can understate heavy tails and distort state inference after extreme observations.", "Smoothed probabilities use future data and must not be represented as information available to a historical decision."]
  },
  {
    key: "kelly", concept: "Kelly Criterion",
    discipline: "Information Theory · Capital Allocation",
    tagline: "Maximising expected log wealth is not the same as minimising ruin risk.",
    wiki: "Kelly criterion",
    why: "Position sizing determines how quickly an edge compounds and how severely estimation error is punished. The Kelly criterion chooses the fraction of capital that maximises expected logarithmic wealth under a specified return distribution. In a binary bet, the optimal fraction depends on win probability and payoff ratio. The result accounts for compounding rather than maximising the next trade's expected profit. Its assumptions are demanding: probabilities and payoffs must be estimated well, opportunities must be modelled correctly, and the investor must tolerate the drawdowns. Full Kelly is highly sensitive to parameter error. Fractional Kelly, exposure constraints and drawdown controls can reduce the cost of uncertainty. A positive estimated edge is not, by itself, a sizing instruction.",
    inside: "In EntropyLite, Kelly sizing belongs downstream of a separately validated edge estimate and upstream of portfolio exposure constraints. The audit trail should show win probability, payoff ratio, uncertainty, chosen fraction and caps applied by risk controls. If inputs are not statistically defensible, the correct output is no allocation rather than a precise-looking fraction.",
    heading: "The binary-bet solution",
    body: "p is the probability of winning, q is the probability of losing, b is net profit per unit staked on a win, and f is the fraction of wealth staked. This expression maximises expected log wealth in the idealised repeated-bet setting. It assumes probabilities and payoff ratios are stable and known. For continuous returns, the objective is to maximise E[log(1 + fR)] subject to positive wealth.",
    equation: "f* = (b p − q) / b,   q = 1 − p",
    failures: ["Small errors in estimated probabilities or payoffs can materially overstate the optimal fraction.", "Correlated opportunities invalidate independent bet sizing; portfolio-level dependence matters.", "The log-optimal solution can experience severe interim drawdowns and may violate liquidity or mandate constraints."]
  },
  {
    key: "cvar", concept: "Conditional Value-at-Risk (CVaR)",
    discipline: "Risk Theory · Tail Risk",
    tagline: "A quantile marks the threshold; expected shortfall measures the tail beyond it.",
    wiki: "Expected shortfall",
    why: "Value-at-Risk reports a loss quantile at a chosen confidence level. It does not describe how severe losses may be after that threshold is crossed. Expected shortfall, commonly called CVaR in optimisation contexts, measures average loss in the tail beyond the quantile for continuous distributions. This makes it useful for comparing portfolios with different tail shapes and is coherent under standard conditions. The estimate remains model-dependent: historical windows may contain too few tail observations, parametric distributions can understate extremes, and simulated tails inherit the assumptions of the simulator. A CVaR number without horizon, confidence level, loss convention and estimation method is incomplete.",
    inside: "In EntropyLite, tail-risk outputs should identify the horizon, confidence level, scenario count or historical window, and loss convention. Portfolio CVaR cannot be inferred by simply adding individual asset CVaRs because dependence changes the aggregate tail. The measure is a risk summary, not a maximum-loss guarantee.",
    heading: "Expected loss in the tail",
    body: "L denotes portfolio loss and VaRα is its α-quantile. For continuous loss distributions, expected shortfall is the conditional mean loss beyond that quantile. With discrete scenarios, the quantile-integral definition is more robust and avoids ambiguity when many scenarios share the quantile loss.",
    equation: "ESα(L) = E[L | L ≥ VaRα(L)]",
    failures: ["Short samples contain few extreme observations, making non-parametric tail estimates noisy.", "A misspecified dependence model can understate simultaneous losses even when marginal distributions look reasonable.", "Expected shortfall is not a maximum-loss bound; realised losses can exceed the reported tail average."]
  },
  {
    key: "black-litterman", concept: "Black–Litterman Portfolio Model",
    discipline: "Bayesian Portfolio Theory · Views Integration",
    tagline: "A disciplined way to combine a prior with uncertain views.",
    wiki: "Black–Litterman model",
    why: "Mean–variance optimisation is sensitive to expected-return inputs. Small changes in estimated means can produce extreme weights because the optimiser treats those estimates as precise. Black–Litterman starts from equilibrium-implied returns and combines them with explicit investor views, weighted by their uncertainty. The result is a posterior expected-return vector for portfolio construction. The method does not eliminate estimation risk; it makes prior, views and confidence assumptions explicit. Its output can be dominated by the risk-aversion parameter, covariance matrix, view matrix or uncertainty scale. A credible implementation exposes these inputs rather than presenting posterior weights as objective truth.",
    inside: "In EntropyLite, the audit trail should include equilibrium prior, covariance estimate, view matrix, view vector, uncertainty matrix and posterior result. Each view should have a source, timestamp and confidence rationale. Show portfolio weights before and after constraints to separate the effect of views from the optimiser.",
    heading: "Bayesian combination of prior and views",
    body: "Π is the equilibrium prior return vector, Σ is covariance, τ scales prior uncertainty, P maps assets to views, Q contains view returns and Ω is the view-error covariance matrix. The posterior is a precision-weighted combination: low-uncertainty views exert more influence, while uncertain views leave it closer to the prior. Matrix dimensions and units must be consistent.",
    equation: "μBL = [(τΣ)⁻¹ + PᵀΩ⁻¹P]⁻¹[(τΣ)⁻¹Π + PᵀΩ⁻¹Q]",
    failures: ["A poor equilibrium prior can anchor the posterior around an inappropriate baseline.", "Overconfident views, represented by an Ω that is too small, can dominate and create concentrated portfolios.", "Inconsistent units, asset ordering or matrix dimensions can produce plausible-looking but invalid outputs."]
  },
  {
    key: "garch", concept: "GARCH Volatility Clustering",
    discipline: "Econometrics · Conditional Volatility",
    tagline: "Volatility is dynamic; yesterday's shock can change tomorrow's risk.",
    wiki: "Autoregressive conditional heteroskedasticity",
    why: "Financial returns often show little linear autocorrelation while their squared or absolute values remain serially dependent. Large moves tend to cluster and quiet periods tend to persist. GARCH models capture this by making conditional variance depend on past squared shocks and past conditional variance. This offers a practical alternative to constant-volatility assumptions for forecasting and risk measurement. Usefulness depends on the innovation distribution, parameter stability and estimation window. A symmetric specification may miss leverage effects, while a fitted model can react poorly to structural breaks. Volatility forecasts are conditional estimates, not observations of a fixed latent truth.",
    inside: "In EntropyLite, a volatility forecast should identify model specification, innovation distribution, fitted parameters, residual diagnostics and forecast horizon. Downstream risk calculations should identify the forecast version they consumed. Comparing forecasts with realised volatility is necessary to detect calibration drift.",
    heading: "The GARCH(1,1) variance recursion",
    body: "εₜ is the return innovation and hₜ is conditional variance. ω is the long-run variance component, α controls response to the latest squared shock, and β controls persistence from the previous variance estimate. Under positivity and stationarity conditions, the model produces time-varying conditional variance. Residual diagnostics and distributional assumptions remain essential.",
    equation: "hₜ = ω + α ε²ₜ₋₁ + β hₜ₋₁",
    failures: ["A symmetric specification can miss asymmetric volatility responses to negative and positive shocks.", "Near-integrated persistence can make forecasts slow to adapt after structural change.", "A reasonable variance forecast does not guarantee that the assumed tail distribution is correct."]
  },
  {
    key: "black-scholes", concept: "Black–Scholes–Merton and the Greeks",
    discipline: "Derivatives Pricing · Risk Sensitivities",
    tagline: "A price is conditional on assumptions; Greeks describe local sensitivity.",
    wiki: "Black–Scholes model",
    why: "An option's value depends on more than the direction of its underlying asset. Time, volatility, rates and payoff shape all matter. Black–Scholes–Merton gives a benchmark price for European options under restrictive assumptions including lognormal prices, constant volatility and frictionless continuous hedging. Greeks describe local sensitivities to spot, volatility and time. They are useful for risk attribution, but local sensitivities can mislead when the market moves materially or volatility surfaces change. The model is best treated as a reference framework whose assumptions and calibration remain visible.",
    inside: "In EntropyLite, option valuation should distinguish model price from market price and show volatility input, maturity, rates, dividend assumptions and contract conventions. Greeks should be recalculated under the same market snapshot and supplemented by scenario repricing for large moves. Delta alone is not a complete options risk report.",
    heading: "The European call benchmark",
    body: "S₀ is spot, K is strike, T is time to expiry, r is the continuously compounded risk-free rate, σ is volatility and N is the standard normal cumulative distribution. d₂ = d₁ − σ√T. The formula assumes idealised trading conditions. In practice, implied volatility varies by strike and maturity, so a single constant σ is an approximation.",
    equation: "C = S₀N(d₁) − Ke⁻ʳᵀN(d₂),   d₁ = [ln(S₀/K) + (r + σ²/2)T] / (σ√T)",
    failures: ["Volatility smiles and skews violate the constant-volatility assumption.", "Discrete hedging, transaction costs, jumps and gaps create risks absent from continuous hedging.", "Greeks are local derivatives; large moves require full repricing rather than linear extrapolation."]
  },
  {
    key: "cointegration", concept: "Cointegration and Pairs Trading",
    discipline: "Time-Series Econometrics · Statistical Arbitrage",
    tagline: "Two drifting series can share a stable long-run relationship.",
    wiki: "Cointegration",
    why: "A spread between two non-stationary price series can appear mean-reverting by chance. Cointegration tests whether a linear combination of individually non-stationary series is stationary. This is central to some statistical-arbitrage strategies because it distinguishes a potentially stable long-run relationship from simple correlation. The Engle–Granger method estimates a long-run relation and tests residuals for a unit root using appropriate critical values. Even a statistically credible relationship can break when economic linkages, market structure or financing conditions change.",
    inside: "In EntropyLite, a pairs research record should include formation window, hedge-ratio method, test specification, critical values, residual diagnostics and out-of-sample monitoring. Freeze the spread definition before evaluating a trading rule. A detected relationship is a hypothesis to monitor, not a permanent market law.",
    heading: "A stationary linear combination",
    body: "The individual series yₜ and xₜ are integrated of order one, while residual uₜ from the long-run relation is stationary. Coefficient β defines the hedge ratio. In Engle–Granger, β is estimated first and residuals are tested using critical values appropriate to estimated cointegration residuals. The relationship must then be assessed out of sample.",
    equation: "yₜ − βxₜ = uₜ,   uₜ ~ I(0) when yₜ, xₜ ~ I(1)",
    failures: ["Testing many pairs creates multiple-testing and data-snooping risk.", "Cointegration can disappear after structural breaks or changes in market microstructure.", "A stationary spread does not guarantee profitable convergence after borrow and execution costs."]
  },
  {
    key: "ornstein-uhlenbeck", concept: "Ornstein–Uhlenbeck Mean Reversion",
    discipline: "Stochastic Processes · Mean Reversion",
    tagline: "Mean reversion has a speed, a level and a noise scale.",
    wiki: "Ornstein–Uhlenbeck process",
    why: "A mean-reverting strategy requires more than observing that a series has fallen recently. It needs a model of the level toward which the process tends, its speed of adjustment and uncertainty around that path. The Ornstein–Uhlenbeck process is a continuous-time Gaussian mean-reverting process used for spreads, rates and other quantities that fluctuate around a long-run level. Its parameters imply a characteristic half-life, translating the model into a holding-period hypothesis. It is not automatically appropriate for asset prices, which are generally non-stationary. A stable fitted mean can also be an artefact of a short sample or an expired regime.",
    inside: "In EntropyLite, an OU spread model should report equilibrium level, reversion speed, diffusion scale, half-life, residual diagnostics and calibration window. Strategy evaluation should compare expected convergence time with liquidity, financing and execution constraints. Monitor parameter drift.",
    heading: "The mean-reverting diffusion",
    body: "Xₜ is the state variable, μ is its long-run mean, θ > 0 is reversion speed, σ is diffusion scale and Wₜ is Brownian motion. Conditional expectation converges exponentially toward μ. The half-life of a deviation is ln(2)/θ. The model assumes constant parameters and Gaussian innovations.",
    equation: "dXₜ = θ(μ − Xₜ)dt + σdWₜ",
    failures: ["A changing equilibrium level makes historical mean estimates stale.", "Gaussian diffusion omits jumps and may understate abrupt spread dislocations.", "An estimated half-life may be unstable and need not match realised exit time."]
  },
  {
    key: "sharpe-ratio", concept: "Sharpe Ratio and Its Statistical Limits",
    discipline: "Performance Measurement · Statistical Inference",
    tagline: "A high realised Sharpe is a statistic to interrogate, not a verdict.",
    wiki: "Sharpe ratio",
    why: "The Sharpe ratio summarises excess return per unit of return volatility. It is simple to compare, but can mislead when returns are serially correlated, non-normal, selected after many trials or measured over a short sample. Annualising a daily Sharpe by multiplying by the square root of periods assumes conditions that often fail in financial data. A strategy with option-like payoffs can report a high Sharpe while hiding negative skew and crash exposure. Performance assessment therefore needs confidence intervals, drawdown analysis, tail metrics, turnover and a record of how many alternatives were tested. The ratio is descriptive, not proof of durable edge.",
    inside: "In EntropyLite, a Sharpe display should identify return frequency, risk-free-rate convention, sample length, annualisation factor and whether returns are net of costs. Place it beside drawdown, skew, kurtosis, tail loss and out-of-sample results. Preserve experiment history to expose selection bias.",
    heading: "Excess return per unit of volatility",
    body: "R̄ₚ is mean portfolio return, R̄f is mean risk-free return over the same periods, and sₚ is the sample standard deviation. The usual annualisation rule SRannual ≈ SRperiod√m assumes independent, identically distributed returns with finite variance. Serial correlation changes effective scaling and can inflate the reported statistic.",
    equation: "SR = (R̄ₚ − R̄f) / sₚ",
    failures: ["Serial correlation can make naïve annualisation overstate risk-adjusted performance.", "Multiple testing and strategy selection bias make the best observed Sharpe upward-biased.", "Volatility treats upside and downside symmetrically and can conceal negative skew or crash losses."]
  },
  {
    key: "backtest-overfitting", concept: "Backtest Overfitting and Multiple Testing",
    discipline: "Quant Research · Model Validation",
    tagline: "The more strategies you try, the less impressive the winner becomes.",
    wiki: "Data dredging",
    why: "A strategy can look profitable because it captures a real effect, or because the researcher searched enough parameter combinations to find a lucky historical fit. Every variation in universe, feature, threshold, holding period and execution rule is another implicit test. Selecting the best result and reporting its ordinary Sharpe ignores this search process. The Deflated Sharpe Ratio and related methods attempt to account for selection bias and non-normal returns. They do not replace a clean holdout period or credible economic hypothesis. A robust process records failed experiments as well as winners, freezes decisions before evaluation and tests realistic costs.",
    inside: "In EntropyLite, each experiment should have an immutable specification, data interval, parameter set, cost model, trial identifier and out-of-sample boundary. The number of trials should remain visible when interpreting performance. A final score must not erase the search history that produced it.",
    heading: "Selection-adjusted performance",
    body: "The Deflated Sharpe Ratio adjusts an observed Sharpe for selection effects, sample length and non-normality. Its benchmark depends on the expected maximum Sharpe across the trials considered. The effective number of independent trials is difficult to estimate when experiments are correlated, so the implementation must document its assumptions rather than treating a correction as an automatic guarantee.",
    equation: "DSR = Φ((SR̂ − SR₀) / SE[SR̂])",
    failures: ["The effective number of independent trials is difficult to estimate when experiments are correlated.", "A holdout repeatedly consulted during development ceases to be a genuine holdout.", "Statistical corrections cannot rescue a strategy whose returns disappear after realistic execution costs."]
  }
];

function indiaDate(): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return get("year") + "-" + get("month") + "-" + get("day");
}

function topicFor(date: string): Topic {
  const [year, month, day] = date.split("-").map(Number);
  const index = Math.floor(Date.UTC(year, month - 1, day) / 86400000) % TOPICS.length;
  return TOPICS[(index + TOPICS.length) % TOPICS.length];
}

function crossrefDate(item: any): string | undefined {
  const parts = item?.["published-print"]?.["date-parts"]?.[0] ?? item?.["published-online"]?.["date-parts"]?.[0] ?? item?.created?.["date-parts"]?.[0];
  return Array.isArray(parts) ? parts.filter(Boolean).join("-") : undefined;
}

async function loadSources(topic: Topic): Promise<CadenceSource[]> {
  const wikiUrl = "https://en.wikipedia.org/wiki/" + encodeURIComponent(topic.wiki.replace(/ /g, "_"));
  const crossrefSearch = "https://search.crossref.org/?q=" + encodeURIComponent(topic.concept);
  const sources: CadenceSource[] = [
    { title: "Wikipedia: " + topic.wiki, url: wikiUrl, publisher: "Wikipedia", kind: "encyclopedia" },
    { title: "Research papers on " + topic.concept, url: crossrefSearch, publisher: "Crossref", kind: "research-index" }
  ];
  const results = await Promise.allSettled([
    fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(topic.wiki), { headers: { Accept: "application/json" } }),
    fetch("https://api.crossref.org/works?query.bibliographic=" + encodeURIComponent(topic.concept) + "&rows=3&select=title,DOI,published-print,published-online,publisher,URL,score", { headers: { Accept: "application/json" } })
  ]);
  const wiki = results[0];
  if (wiki.status === "fulfilled" && wiki.value.ok) {
    try {
      const data = await wiki.value.json();
      if (data?.title && data?.content_urls?.desktop?.page) {
        sources[0] = { title: "Wikipedia: " + data.title, url: data.content_urls.desktop.page, publisher: "Wikipedia", kind: "encyclopedia" };
      }
    } catch { /* Keep the stable article link. */ }
  }
  const crossref = results[1];
  if (crossref.status === "fulfilled" && crossref.value.ok) {
    try {
      const data = await crossref.value.json();
      const items = Array.isArray(data?.message?.items) ? data.message.items : [];
      const best = items.find((item: any) => item?.score >= 20 && item?.title?.[0] && item?.URL);
      if (best) sources.push({
        title: best.title[0], url: best.URL, publisher: best.publisher || "Crossref-indexed publication",
        date: crossrefDate(best), kind: "research-index"
      });
    } catch { /* Keep the Crossref search link. */ }
  }
  return sources;
}

export async function fetchDailyResearchEntry(): Promise<CadenceEntry> {
  const publishDate = indiaDate();
  const topic = topicFor(publishDate);
  const sources = await loadSources(topic);
  return {
    slug: "research-" + topic.key + "-" + publishDate,
    publishDate,
    concept: topic.concept,
    tagline: topic.tagline,
    discipline: topic.discipline,
    readMinutes: 6,
    whyItMatters: topic.why,
    insideTheSystem: { caption: "Research model: " + topic.concept, image: null, annotation: topic.inside },
    mathematicalCore: [{ heading: topic.heading, body: topic.body, equation: topic.equation }],
    failureModes: topic.failures,
    providersUsed: [],
    sources
  };
}

export async function fetchDailyResearchEntryIfSlug(slug: string): Promise<CadenceEntry | null> {
  const entry = await fetchDailyResearchEntry();
  return entry.slug === slug ? entry : null;
}
