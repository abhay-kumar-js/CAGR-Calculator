const CalculatorForm = ({
  initialInvestment,
  setInitialInvestment,
  finalInvestment,
  setFinalInvestment,
  years,
  setYears,
  onCalculate,
  onReset,
  error,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
      <h2 className="mb-2 text-xl font-semibold">Investment Details</h2>

      <p className="mb-6 text-sm text-gray-400">
        Enter your investment information below.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Initial Investment */}
        <div>
          <label
            htmlFor="initialInvestment"
            className="mb-2 block text-sm text-gray-300"
          >
            Initial Investment (₹)
          </label>

          <input
            id="initialInvestment"
            name="initialInvestment"
            type="number"
            min="0"
            step="any"
            required
            placeholder="e.g. 100000"
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(e.target.value)}
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none transition focus:border-emerald-500"
          />
        </div>

        {/* Final Investment */}
        <div>
          <label
            htmlFor="finalInvestment"
            className="mb-2 block text-sm text-gray-300"
          >
            Final Investment Value (₹)
          </label>

          <input
            id="finalInvestment"
            name="finalInvestment"
            type="number"
            min="0"
            step="any"
            required
            placeholder="e.g. 200000"
            value={finalInvestment}
            onChange={(e) => setFinalInvestment(e.target.value)}
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none transition focus:border-emerald-500"
          />
        </div>

        {/* Investment Duration */}
        <div>
          <label htmlFor="years" className="mb-2 block text-sm text-gray-300">
            Investment Duration (Years)
          </label>

          <input
            id="years"
            name="years"
            type="number"
            min="0"
            step="any"
            required
            placeholder="e.g. 5"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none transition focus:border-emerald-500"
          />
        </div>

        {/* Error Message */}
        {error && (
          <p
            className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 ">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-emerald-500 py-3 font-semibold text-gray-950 transition hover:bg-emerald-400 cursor-pointer"
          >
            Calculate CAGR
          </button>

          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-gray-700 px-5 py-3 font-semibold text-gray-300 transition hover:bg-gray-800  cursor-pointer"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default CalculatorForm;
