import { useEffect, useRef } from "react";
import gsap from "gsap";
import Calculator from "./components/Calculator";
import Footer from "./components/Footer";

const App = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".page-heading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".calculator-wrapper", {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-gray-950 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <header className="page-heading mb-10 text-center">
          <h1 className="text-3xl font-bold md:text-4xl">CAGR Calculator</h1>

          <p className="mt-3 text-gray-400">
            Calculate the annualized growth rate of your investment.
          </p>
        </header>

        <div className="calculator-wrapper">
          <Calculator />
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default App;
