import AnimatedNumber from "./AnimatedNumber";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const ResultCard = ({ results }) => {
  const resultRef = useRef(null);

  useEffect(() => {
    if (!results || !resultRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".result-item", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, resultRef);

    return () => ctx.revert();
  }, [results]);
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(2)}%`;
  };

  return (
    <div
      ref={resultRef}
      className="rounded-2xl border border-gray-800 bg-gray-900 p-6"
    >
      <h2 className="mb-2 text-xl font-semibold">Investment Results</h2>

      <p className="mb-6 text-sm text-gray-400">
        Your investment performance summary.
      </p>

      {results && (
        <div className="space-y-5">
          {/* Main CAGR Result */}
          <div className="result-item rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/15 to-gray-900 p-6">
            <p className="text-sm font-medium text-emerald-300">
              Annualized Growth Rate
            </p>

            <h3 className="mt-3 text-5xl font-bold tracking-tight text-white sm:text-5xl">
              <AnimatedNumber value={results.cagr} />
            </h3>

            <p className="mt-2 text-xs text-gray-400">
              Compound Annual Growth Rate
            </p>
          </div>

          {/* Profit and Return */}
          <div className="grid grid-cols-2 gap-4">
            <div className="result-item rounded-xl border border-gray-800 bg-gray-800/70 p-4">
              <p className="text-xs text-gray-400">Total Profit / Loss</p>

              <p
                className={`mt-2 text-xl font-semibold ${
                  results.profitLoss >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {formatCurrency(results.profitLoss)}
              </p>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-800/70 p-4">
              <p className="text-xs text-gray-400">Total Return</p>

              <p
                className={`mt-2 text-xl font-semibold ${
                  results.totalReturn >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {formatPercentage(results.totalReturn)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
