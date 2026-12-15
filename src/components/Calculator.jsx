import { useState } from "react";
import CalculatorForm from "./CalculatorForm";
import ResultCard from "./ResultCard";

const Calculator = () => {
  // Shared input states
  const [initialInvestment, setInitialInvestment] = useState("");
  const [finalInvestment, setFinalInvestment] = useState("");
  const [years, setYears] = useState("");

  // Store calculation results
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  // Calculate CAGR
  const handleCalculate = () => {
    setError("");
    setResults(null);

    // Convert string values into numbers
    const initial = Number(initialInvestment);
    const final = Number(finalInvestment);
    const duration = Number(years);

    // Validate inputs
    if (initialInvestment === "" || finalInvestment === "" || years === "") {
      setError("Please fill in all fields.");
      return;
    }

    if (
      !Number.isFinite(initial) ||
      !Number.isFinite(final) ||
      !Number.isFinite(duration)
    ) {
      setError("Please enter valid numbers.");
      return;
    }

    if (initial <= 0 || final < 0 || duration <= 0) {
      setError(
        "Initial investment and duration must be greater than zero. Final value cannot be negative.",
      );
      return;
    }

    // CAGR formula
    const cagr = (Math.pow(final / initial, 1 / duration) - 1) * 100;

    // Additional calculations
    const profitLoss = final - initial;
    const totalReturn = ((final - initial) / initial) * 100;

    // Update results
    setResults({
      cagr,
      profitLoss,
      totalReturn,
    });
  };

  const handleReset = () => {
    setInitialInvestment("");
    setFinalInvestment("");
    setYears("");
    setResults(null);
    setError("");
  };

  return (
    <section className="grid gap-6 md:grid-cols-2">
      <CalculatorForm
        initialInvestment={initialInvestment}
        setInitialInvestment={setInitialInvestment}
        finalInvestment={finalInvestment}
        setFinalInvestment={setFinalInvestment}
        years={years}
        setYears={setYears}
        onCalculate={handleCalculate}
        onReset={handleReset}
        error={error}
      />

      <ResultCard results={results} />
    </section>
  );
};

export default Calculator;
