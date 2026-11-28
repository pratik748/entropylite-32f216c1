/**
 * Reviewed Cadence research catalogue. Draft generation is deterministic and
 * browser-local; publishing is an explicit authenticated admin action.
 */
import type { CadenceEntry, CadenceSource } from "@/data/cadence";

type Topic = {
  key:string; concept:string; discipline:string; tagline:string; why:string; system:string;
  modules:string[]; status:"implemented"|"approximation";
  sections:{heading:string;body:string;equation?:string}[];
  failures:string[]; sources:CadenceSource[];
};
const topics:Topic[] = [
{
 key:"covariance-estimation",concept:"Covariance Estimation Under High Dimensionality",
 discipline:"Statistical Estimation · Portfolio Risk",
 tagline:"An optimiser magnifies estimation error precisely where the covariance matrix is weakest.",
 why:"With N assets and T observations, the sample covariance matrix estimates N(N+1)/2 second moments from finite data. When T is not large relative to N, extreme eigenvalues are biased and the matrix can be poorly conditioned. Portfolio optimisation may then amplify noise into concentrated positions. Shrinkage combines the sample matrix with a structured target. The trade is deliberate: accept some target bias to reduce estimation variance. The target is not truth, and improved conditioning is not proof of improved portfolio performance.",
 system:"Implemented in src/lib/quant/covariance.ts as a constant-correlation Ledoit–Wolf-style estimator, alongside EWMA covariance, a fixed-decay DCC-lite driver and PSD hygiene. This is the repository's implementation contract; it should not be described as identical to every Ledoit–Wolf estimator in the literature. Preserve sample window, N, T, target, δ, eigenvalues and PSD correction with every estimate.",
 modules:["src/lib/quant/covariance.ts","src/lib/quant/institutional.ts","src/lib/portfolio-math.ts"],status:"implemented",
 sections:[
  {heading:"Shrinkage estimator",body:"Let S be the sample covariance matrix, F a structured target and δ the estimated shrinkage intensity. The convex combination pulls noisy sample estimates toward the target. In the constant-correlation target, diagonal elements retain sample variances while off-diagonal correlations are pulled toward their cross-sectional average. The target and δ estimator are part of the model specification.",equation:"Σ̂ = (1 − δ)S + δF,   0 ≤ δ ≤ 1"},
  {heading:"Why conditioning changes weights",body:"Before constraints, the global minimum-variance solution is proportional to Σ⁻¹1. Small eigenvalues make inversion highly sensitive to estimation error. Shrinkage can regularise this input, but it does not solve expected-return error, changing dependence, costs or unstable constraints. A PSD projection is a numerical repair, not a statistical validation.",equation:"w* = Σ⁻¹1 / (1ᵀΣ⁻¹1)"},
  {heading:"Required empirical test",body:"Compare raw and shrunk estimators on rolling out-of-sample windows. Track realised variance, covariance forecast loss, condition number, weight turnover and concentration. Compare diagonal, constant-correlation and factor targets. Select windows and targets inside the training sample; do not tune them on the final holdout."}
 ],
 failures:["A constant-correlation target can be misspecified when sector or factor structure dominates.","Serial dependence, asynchronous observations, heavy tails and structural breaks affect standard sampling assumptions.","PSD projection can conceal upstream data or numerical problems; record correction magnitude.","Lower covariance estimation error does not guarantee higher returns or stable weights."],
 sources:[
  {title:"A Well-Conditioned Estimator for Large-Dimensional Covariance Matrices",citation:"Ledoit, O. & Wolf, M. (2004), Journal of Multivariate Analysis, 88(2), 365–411.",publisher:"Elsevier · Journal of Multivariate Analysis",date:"2004",url:"https://doi.org/10.1016/S0047-259X(03)00096-4",kind:"primary-paper"},
  {title:"Honey, I Shrunk the Sample Covariance Matrix",citation:"Ledoit, O. & Wolf, M. (2004), The Journal of Portfolio Management, 30(4), 110–119.",publisher:"The Journal of Portfolio Management",date:"2004",url:"https://ledoit.net/Honey_2004.pdf",kind:"primary-paper"}
 ]
},
{
 key:"dynamic-correlation",concept:"Dynamic Correlation and the Limits of DCC-Lite",
 discipline:"Multivariate Econometrics · Conditional Dependence",
 tagline:"A stress-sensitive correlation estimate is not automatically a full DCC-GARCH model.",
 why:"Portfolio risk depends on marginal volatility and cross-asset dependence. Static correlation can understate joint risk when dependence changes. Engle's Dynamic Conditional Correlation framework separates univariate volatility dynamics from a parsimonious correlation process. Canonical DCC is a parameterised model with estimation and inference. A fixed-decay approximation can be computationally useful, but its status and limitations must be explicit.",
 system:"EntropyLite implements a fixed-decay EWMA-style correlation driver in src/lib/quant/covariance.ts. It standardises returns using EWMA volatility, updates a correlation driver and normalises it. This is DCC-lite inspired by Engle, not canonical DCC with likelihood-based parameter estimation. Never attribute the canonical model's inference or guarantees to this approximation.",
 modules:["src/lib/quant/covariance.ts"],status:"approximation",
 sections:[
  {heading:"Canonical DCC recursion",body:"In a standard DCC specification, standardised residuals zₜ update an unnormalised conditional correlation driver Qₜ. The long-run target Q̄, news coefficient a and persistence coefficient b govern the recursion. Normalising Qₜ by its diagonal produces a correlation matrix. Estimation imposes parameter restrictions and typically uses a likelihood-based two-step procedure.",equation:"Qₜ = (1 − a − b)Q̄ + a zₜ₋₁zₜ₋₁ᵀ + bQₜ₋₁"},
  {heading:"What DCC-lite changes",body:"A fixed-decay recursion replaces estimated a and b with a chosen λ and omits canonical likelihood estimation. That lowers complexity but changes the statistical object. Label it EWMA dynamic correlation or DCC-lite, expose λ and the observation window, and do not imply it is a fitted DCC-GARCH model.",equation:"Qₜ = λQₜ₋₁ + (1 − λ)zₜ₋₁zₜ₋₁ᵀ"},
  {heading:"Validation contract",body:"Compare fixed-decay outputs against static correlation and canonical DCC on identical point-in-time data. Evaluate rolling covariance forecast loss, stress response, parameter sensitivity, missing observations and asynchronous closes. Select λ only within training windows. Log the data snapshot and version used by every downstream risk decision."}
 ],
 failures:["A fixed decay cannot adapt persistence to the data and may lag abrupt regime changes.","The approximation does not inherit canonical DCC likelihood inference.","Short histories, near-zero variance and asynchronous data destabilise correlation estimates.","Correlation does not rise uniformly across all pairs in every crisis."],
 sources:[
  {title:"Dynamic Conditional Correlation: A Simple Class of Multivariate Generalized ARCH Models",citation:"Engle, R. (2002), Journal of Business & Economic Statistics, 20(3), 339–350.",publisher:"Journal of Business & Economic Statistics",date:"2002",url:"https://doi.org/10.1198/073500102288618487",kind:"primary-paper"}
 ]
},
{
 key:"portfolio-allocation",concept:"HRP and Black–Litterman: Two Different Allocation Problems",
 discipline:"Portfolio Construction · Bayesian Estimation",
 tagline:"One method structures risk; the other combines equilibrium with uncertain views.",
 why:"Mean–variance portfolios can be unstable when expected returns are estimated poorly. Black–Litterman combines equilibrium-implied returns with explicit views and uncertainty about those views. Hierarchical Risk Parity addresses a different problem: it uses a correlation hierarchy and recursive allocation without directly inverting the covariance matrix. They are complementary tools, not synonyms for institutional optimisation. A research process must expose which problem each method solves and compare results under identical data, constraints and costs.",
 system:"Both methods are implemented in src/lib/quant/allocation.ts. HRP uses correlation distance, hierarchical clustering and recursive bisection. Black–Litterman combines equilibrium prior Π with views P, Q and Ω. Preserve prior, view confidence, covariance version, cluster order, constraints and final weights. Presence in the codebase is not evidence of out-of-sample superiority.",
 modules:["src/lib/quant/allocation.ts","src/lib/quant/covariance.ts","src/lib/portfolio-math.ts"],status:"implemented",
 sections:[
  {heading:"Black–Litterman posterior",body:"Π is equilibrium prior returns, Σ is covariance, τ scales prior uncertainty, P maps assets to views, Q contains view returns and Ω is view-error covariance. Lower uncertainty in Ω gives a view more influence. Return horizons, units and matrix dimensions must agree.",equation:"μBL = [(τΣ)⁻¹ + PᵀΩ⁻¹P]⁻¹[(τΣ)⁻¹Π + PᵀΩ⁻¹Q]"},
  {heading:"Hierarchical Risk Parity",body:"HRP maps correlations to a distance, clusters assets, quasi-diagonalises the covariance matrix and recursively allocates between clusters. Avoiding a global covariance inverse can improve numerical behaviour under collinearity. Results still depend on the distance, linkage, ordering and recursive split rule.",equation:"dᵢⱼ = √(½(1 − ρᵢⱼ))"},
  {heading:"Comparison protocol",body:"Compare HRP, constrained mean–variance, equal-risk contribution and Black–Litterman on the same point-in-time universe, covariance, cost model and rebalance schedule. Report realised volatility, drawdown, turnover, concentration, tail loss and constraint breaches. Perturb clusters and views to test allocation stability."}
 ],
 failures:["Black–Litterman can be dominated by a poor equilibrium prior or overconfident view covariance Ω.","HRP is sensitive to correlation estimation and clustering instability.","Neither method repairs look-ahead bias, survivorship bias, unrealistic costs or unstable universes.","Performance comparisons are invalid when data windows, constraints or rebalance assumptions differ."],
 sources:[
  {title:"Global Portfolio Optimization",citation:"Black, F. & Litterman, R. (1992), Financial Analysts Journal, 48(5), 28–43.",publisher:"CFA Institute · Financial Analysts Journal",date:"1992",url:"https://doi.org/10.2469/faj.v48.n5.28",kind:"primary-paper"},
  {title:"Building Diversified Portfolios that Outperform Out of Sample",citation:"López de Prado, M. (2016), The Journal of Portfolio Management, 42(4), 59–69.",publisher:"The Journal of Portfolio Management",date:"2016",url:"https://doi.org/10.3905/jpm.2016.42.4.059",kind:"primary-paper"}
 ]
},
{
 key:"backtest-validation",concept:"Backtest Selection Risk: PBO, DSR and Reality Checks",
 discipline:"Empirical Finance · Multiple Testing · Model Validation",
 tagline:"The search process is part of the evidence; the winner cannot be judged in isolation.",
 why:"A strategy selected from hundreds of variants is not equivalent to one specified before observing the data. Repeated changes to features, thresholds, universes and holding periods create multiple-testing bias. The best observed Sharpe is upward biased even when candidates have no true edge. PBO, PSR/DSR and White's Reality Check address different aspects of this problem. They are complementary diagnostics, not a single magic robustness score.",
 system:"EntropyLite's validation layer includes walk-forward splits, purged folds with embargo, CSCV/PBO, PSR/DSR, Sharpe standard error, minimum track-record length, stationary-bootstrap Reality Check and Benjamini–Hochberg FDR. See src/lib/quant/validation.ts. The experiment ledger must retain every tested variant, selection rule, data interval, benchmark and cost assumption.",
 modules:["src/lib/quant/validation.ts","src/lib/quant/upgrades.test.ts"],status:"implemented",
 sections:[
  {heading:"Probability of Backtest Overfitting",body:"CSCV partitions history into an even number of blocks, forms complementary in-sample and out-of-sample combinations, selects the in-sample winner and records its relative OOS rank. PBO estimates the fraction of partitions where the selected winner ranks below the OOS median. It diagnoses selection instability; it is not the probability of losing money in the next period.",equation:"PBO = Pr(ω ≤ 0),   ω = logit(relative OOS rank)"},
  {heading:"Probabilistic and Deflated Sharpe",body:"PSR estimates the probability that the true Sharpe exceeds a benchmark, using the finite-sample distribution of the estimated Sharpe. Under non-normal returns, the standard-error term depends on sample skewness and raw kurtosis. DSR applies the same probability calculation against an elevated benchmark: the expected maximum Sharpe generated by the research trial set. The expected-maximum approximation assumes an effective number of independent trials; correlated variants make that count uncertain. EntropyLite estimates trial dispersion from the observed strategy Sharpe cross-section, which is a practical proxy rather than a complete dependence-adjusted effective-trial estimator. Report the trial universe and this limitation.",equation:"PSR = Φ((SR̂ − SR*) / SE),   SE² ≈ [1 − γ₃SR̂ + ((γ₄ − 1)/4)SR̂²] / (T − 1)\nDSR = PSR(SR* = E[max SR across trials])"},
  {heading:"Promotion gate",body:"Use purging and embargo when labels overlap; preserve a final holdout that is not repeatedly inspected; apply family-wise or FDR controls when many candidates are tested; and evaluate net performance after spread, fees, impact, borrow and capacity. Promotion requires a credible economic mechanism as well as statistical evidence."}
 ],
 failures:["Omitted experiments still create hidden selection bias; PBO only sees the supplied strategy set.","DSR depends on effective trial count and dependence assumptions.","Repeated use converts a holdout into another training set.","Statistical significance is not economic significance; costs and capacity can erase the edge."],
 sources:[
  {title:"The Probability of Backtest Overfitting",citation:"Bailey, D. H., Borwein, J. M., López de Prado, M. & Zhu, Q. J. (2017), The Journal of Computational Finance, 20(4).",publisher:"The Journal of Computational Finance",date:"2017",url:"https://doi.org/10.21314/JCF.2016.322",kind:"primary-paper"},
  {title:"The Deflated Sharpe Ratio",citation:"Bailey, D. H. & López de Prado, M. (2014), The Journal of Portfolio Management, 40(5), 94–107.",publisher:"The Journal of Portfolio Management",date:"2014",url:"https://doi.org/10.3905/jpm.2014.40.5.094",kind:"primary-paper"},
  {title:"A Reality Check for Data Snooping",citation:"White, H. (2000), Econometrica, 68(5), 1097–1126.",publisher:"Econometrica",date:"2000",url:"https://doi.org/10.1111/1468-0262.00152",kind:"primary-paper"}
 ]
},
{
 key:"extreme-value-risk",concept:"Extreme Value Theory for Portfolio Tail Risk",
 discipline:"Extreme Statistics · Tail Modelling",
 tagline:"A tail estimate beyond observed losses is an extrapolation, not a measurement.",
 why:"Historical VaR is constrained by the sample. A 99.9% quantile cannot be estimated reliably from a few hundred observations without extrapolation. Peaks-over-threshold EVT models excess losses above a high threshold with a Generalized Pareto Distribution under asymptotic conditions. This can support tail extrapolation, but threshold choice, dependence and exceedance count dominate reliability. Expected Shortfall also requires a finite tail mean; for a GPD this requires shape ξ < 1.",
 system:"EntropyLite implements a peaks-over-threshold GPD fit using probability-weighted moments, EVT VaR/ES and a Hill tail-index cross-check in src/lib/quant/evt.ts. The implementation takes returns and internally models losses as L = −r. Threshold sensitivity, parameter uncertainty and exceedance dependence must be shown; do not present a 99.9% estimate without its supporting tail sample.",
 modules:["src/lib/quant/evt.ts","src/lib/quant/institutional.ts"],status:"implemented",
 sections:[
  {heading:"Generalized Pareto tail",body:"For threshold u and exceedance Y = L − u conditional on L > u, the GPD survival function is (1 + ξy/β)^(−1/ξ), with scale β > 0 and support 1 + ξy/β > 0. ξ controls tail thickness and support. The exponential limit applies as ξ approaches zero.",equation:"P(Y > y | L > u) ≈ (1 + ξy/β)^(−1/ξ)"},
  {heading:"Expected Shortfall",body:"The tail quantile extrapolates beyond threshold u using the exceedance rate and fitted GPD. Under this parameterisation, Expected Shortfall is finite only when ξ < 1. Small exceedance counts create substantial parameter uncertainty, so sensitivity to threshold and confidence level is mandatory.",equation:"ESₚ = (VaRₚ + β − ξu) / (1 − ξ),   ξ < 1"},
  {heading:"Validation",body:"Run threshold stability plots, parameter confidence intervals, exceedance independence diagnostics and rolling backtests. Compare EVT with historical and filtered historical simulation. For clustered losses, consider declustering or an explicit dependence model. A tail fit should not be extrapolated beyond the range where the approximation remains defensible."}
 ],
 failures:["A low threshold violates the asymptotic approximation; a high threshold leaves too few exceedances.","Treating clustered exceedances as independent understates uncertainty.","When ξ ≥ 1, the GPD mean and model-based Expected Shortfall are infinite.","The fitted tail extrapolates beyond observed data and must disclose parameter and threshold uncertainty."],
 sources:[
  {title:"Estimation of Tail-Related Risk Measures for Heteroscedastic Financial Time Series: An Extreme Value Approach",citation:"McNeil, A. J. & Frey, R. (2000), Journal of Empirical Finance, 7(3–4), 271–300.",publisher:"Journal of Empirical Finance",date:"2000",url:"https://doi.org/10.1016/S0927-5398(00)00012-8",kind:"primary-paper"},
  {title:"Models for Exceedances Over High Thresholds",citation:"Davison, A. C. & Smith, R. L. (1990), Journal of the Royal Statistical Society: Series B, 52(3), 393–425.",publisher:"Journal of the Royal Statistical Society: Series B",date:"1990",url:"https://doi.org/10.1111/j.2517-6161.1990.tb01796.x",kind:"primary-paper"}
 ]
},
{
 key:"probability-calibration",concept:"Probability Calibration and Proper Scoring Rules",
 discipline:"Statistical Learning · Forecast Evaluation",
 tagline:"A confidence score has meaning only when outcomes repeatedly agree with it.",
 why:"A model can rank events correctly while assigning probabilities that are systematically too high or too low. Discrimination and calibration are distinct. A calibrated forecast assigns probability p to events that occur approximately p of the time. Proper scoring rules such as Brier score and log loss reward honest probability reports in expectation. Reliability diagrams show calibration by probability bucket, but small samples require uncertainty intervals. Calibration is essential when probabilities feed sizing or risk gates; it does not establish economic value.",
 system:"EntropyLite's calibration layer includes Brier score, log loss, reliability curves, decayed Beta–Bernoulli posteriors, empirical-Bayes shrinkage and bounded online logistic regression. See src/lib/quant/calibration.ts. Preserve forecast timestamp, event definition, horizon, realised outcome and model version; score only after the outcome window closes.",
 modules:["src/lib/quant/calibration.ts","src/lib/evidence/evidence.ts"],status:"implemented",
 sections:[
  {heading:"Brier score",body:"For binary outcomes yᵢ ∈ {0,1} and forecasts pᵢ, the Brier score is mean squared probability error. Lower is better. It is strictly proper for binary events: in expectation, the forecaster minimises the score by reporting its true probability. Diagnose reliability, resolution and event uncertainty separately.",equation:"BS = (1/N) Σᵢ (pᵢ − yᵢ)²"},
  {heading:"Logarithmic score",body:"Log loss heavily penalises confident errors. It can expose overconfident forecasts, but one event assigned a probability extremely close to zero can dominate the aggregate. Any clipping for numerical stability must be disclosed because it changes the score.",equation:"LL = −(1/N) Σᵢ [yᵢlog(pᵢ) + (1−yᵢ)log(1−pᵢ)]"},
  {heading:"Operational discipline",body:"Define event and horizon before scoring. Use out-of-sample forecasts, report reliability with bucket counts and confidence intervals, monitor drift by regime and preserve the online update rule. Do not compare scores across changed event definitions or forecast horizons."}
 ],
 failures:["A calibrated model can have no discrimination or investment value.","Small samples produce noisy reliability estimates; bucket counts and uncertainty intervals are mandatory.","Changing event definitions or horizons makes scores incomparable.","Scoring before the outcome window closes creates leakage."],
 sources:[
  {title:"Verification of Forecasts Expressed in Terms of Probability",citation:'Brier, G. W. (1950), "Verification of Forecasts Expressed in Terms of Probability", Monthly Weather Review, 78(1), 1–3.',publisher:"Monthly Weather Review",date:"1950",url:"https://doi.org/10.1175/1520-0493%281950%29078%3C0001%3AVOFEIT%3E2.0.CO%3B2",kind:"primary-paper"},
  {title:"Strictly Proper Scoring Rules, Prediction, and Estimation",citation:"Gneiting, T. & Raftery, A. E. (2007), Journal of the American Statistical Association, 102(477), 359–378.",publisher:"Journal of the American Statistical Association",date:"2007",url:"https://doi.org/10.1198/016214506000001437",kind:"primary-paper"}
 ]
}
];

/**
 * Public, deterministic catalogue used when the archive table has no rows yet.
 * These are reviewed source-controlled briefs, not generated or represented as
 * database publications. The admin desk continues to read persisted entries only.
 */
export function buildCadenceCatalogue(): CadenceEntry[] {
 const date = indiaDate();
 return topics.map((topic) => ({
  slug: "cadence-" + topic.key,
  publishDate: date,
  concept: topic.concept,
  tagline: topic.tagline,
  discipline: topic.discipline,
  readMinutes: 10,
  whyItMatters: topic.why,
  insideTheSystem: {
   caption: topic.status === "approximation" ? "Implementation boundary" : "EntropyLite implementation note",
   image: null,
   annotation: topic.system,
  },
  mathematicalCore: topic.sections,
  failureModes: topic.failures,
  providersUsed: [],
  sources: topic.sources,
  researchMeta: { status: topic.status, modules: topic.modules, editorialVersion: "2.1-catalogue" },
 }));
}

function indiaDate():string {
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const get=(type:string)=>parts.find(p=>p.type===type)?.value??"";
 return get("year")+"-"+get("month")+"-"+get("day");
}

export function buildNextCadenceDraft(publishedConcepts:string[]=[]):CadenceEntry|null {
 const used=new Set(publishedConcepts.map(x=>x.trim().toLowerCase()));
 const date=indiaDate();
 const [y,m,d]=date.split("-").map(Number);
 const start=Math.floor(Date.UTC(y,m-1,d)/86400000)%topics.length;
 let topic:Topic|undefined;
 for(let i=0;i<topics.length;i++){
  const candidate=topics[(start+i)%topics.length];
  if(!used.has(candidate.concept.toLowerCase())){topic=candidate;break;}
 }
 if(!topic)return null;
 return {
  slug:"cadence-"+topic.key+"-"+date,publishDate:date,concept:topic.concept,tagline:topic.tagline,
  discipline:topic.discipline,readMinutes:10,whyItMatters:topic.why,
  insideTheSystem:{caption:topic.status==="approximation"?"Implementation boundary":"EntropyLite implementation note",image:null,annotation:topic.system},
  mathematicalCore:topic.sections,failureModes:topic.failures,providersUsed:[],sources:topic.sources,
  researchMeta:{status:topic.status,modules:topic.modules,editorialVersion:"2.0"}
 };
}
