import { useState, useRef, useEffect } from "react";
import "./App.css";
import emblem from "./images/logo.png";
import emblem1 from "./images/bat3.png";
import emblem2 from "./images/starrr.png";

export default function ToyotaFinanceApp() {
  const financeRef = useRef(null);
  const [form, setForm] = useState({ income: "", credit: "", budget: "", term: "" });
  const [showPlans, setShowPlans] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    setFadeIn(true);

    // Generate stars
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 100; i++) {
        newStars.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 3 + 1,
          delay: Math.random() * 5,
        });
      }
      setStars(newStars);
    };

    generateStars();
    window.addEventListener("resize", generateStars);
    return () => window.removeEventListener("resize", generateStars);
  }, []);

  const handleInput = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const scrollToFinance = () => financeRef.current?.scrollIntoView({ behavior: "smooth" });

  const calculatePlans = () => {
    if (form.income && form.credit && form.budget && form.term) {
      setShowPlans(true);
    } else {
      alert("Please fill all fields to see plans.");
    }
  };

  const recommendedModels = [
    { name: "Toyota Corolla", price: 25000, type: "Sedan", image: "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/vehicles/2026/corolla/mlp/welcome-mat/COR_MY23_0019_V001_desktop.png?fmt=jpeg&fit=crop&wid=2878" },
    { name: "Toyota RAV4", price: 32000, type: "SUV", image: "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/vehicles/2025/rav4/mlp/short-gallery/RAV_MY25_0003_V001_desktop.png?fmt=jpeg&fit=crop&qlt=90&wid=500" },
    { name: "Toyota Prius", price: 28000, type: "Hybrid", image: "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/vehicles/2026/prius/mlp/welcome/PRS_MY25_0002_V001.png?fmt=jpeg&fit=crop&wid=2878" },
    { name: "Toyota Highlander", price: 38000, type: "SUV", image: "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/vehicles/2026/highlander/mlp/welcome-mat/HLD_MY25_0010_V001_desktop.png?fmt=jpeg&fit=crop&wid=2878" },
  ];

  return (
    <div className={`relative min-h-screen text-white ${fadeIn ? "animate-fadeIn" : "opacity-0"}`}>
      {/* Star background */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-80">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.x}px`,
              top: `${star.y}px`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Main layout */}
      <div className="min-h-screen bg-gradient-to-br from-black via-[#01051c] to-gray-900">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 bg-opacity-20 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-indigo-500">
          <h1 className="text-3xl font-bold text-indigo-400">Celestial Planning</h1>
          <div className="space-x-6">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</button>
            <button onClick={scrollToFinance}>Finance</button>
          </div>
        </nav>

        {/* Continuous Marquee */}
        <div className="overflow-hidden whitespace-nowrap pt-24 p-3">
          <div className="animate-marquee inline-block">
            {Array(30).fill(0).map((_, i) => (
              <img
                key={i}
                src={emblem1}
                alt="Toyota Emblem"
                width={50}
                height={50}
                className="inline-block mx-2"
              />
            ))}
            {Array(30).fill(0).map((_, i) => (
              <img
                key={`dup-${i}`}
                src={emblem1}
                alt="Toyota Emblem"
                width={50}
                height={50}
                className="inline-block mx-2"
              />
            ))}
          </div>
        </div>

        {/* Intro Section */}
        <section className="text-center py-10 bg-gradient-to-br from-indigo-700/30 to-purple-900/30 rounded-2xl shadow-lg backdrop-blur-md border border-indigo-500 max-w-3xl mx-auto mt-10">
          <img src={emblem2} alt="Toyota Emblem" width={200} height={200} className="mx-auto mb-6 rounded-full border-indigo-500" />
          <h2 className="text-3xl font-bold mb-4">Simplify Your Toyota Financing</h2>
          <p className="max-w-xl mx-auto text-gray-300">
            Explore personalized finance and leasing options based on your income, credit score, and lifestyle. Drive among the stars with Toyota Financial Services.
          </p>
          <button onClick={scrollToFinance} className="mt-6 px-6 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700">
            Start Financing
          </button>
        </section>

        {/* Finance Section */}
        <section ref={financeRef} className="p-6 max-w-2xl mx-auto mt-16 bg-gradient-to-br from-gray-800/60 to-black/60 rounded-2xl shadow-lg backdrop-blur-md border border-indigo-500">
          <h2 className="text-2xl font-bold mb-4 text-center text-indigo-300">Personalize Your Financing</h2>
          <div className="space-y-4">
            <input type="number" name="income" placeholder="Monthly Income ($)" value={form.income} onChange={handleInput} className="w-full p-2 rounded bg-gray-900 text-white border border-indigo-500"/>
            <input type="number" name="credit" placeholder="Credit Score" value={form.credit} onChange={handleInput} className="w-full p-2 rounded bg-gray-900 text-white border border-indigo-500"/>
            <input type="number" name="budget" placeholder="Car Budget ($)" value={form.budget} onChange={handleInput} className="w-full p-2 rounded bg-gray-900 text-white border border-indigo-500"/>
            <input type="number" name="term" placeholder="Loan Term (months)" value={form.term} onChange={handleInput} className="w-full p-2 rounded bg-gray-900 text-white border border-indigo-500"/>
            <button onClick={calculatePlans} className="w-full bg-indigo-700 hover:bg-indigo-800 p-2 rounded">View Plans</button>
          </div>

          {showPlans && (
            <div className="mt-8 text-gray-200">
              <h3 className="text-xl font-semibold mb-4 text-center text-indigo-300">Recommended Plans</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-800/70 rounded border border-indigo-500">
                  <p className="font-semibold">Standard Finance Plan</p>
                  <p>Low interest rate, flexible 48-month term.</p>
                  <p>Estimated Monthly Payment: ${(form.budget / form.term * 1.05).toFixed(2)}</p>
                </div>
                <div className="p-4 bg-gray-800/70 rounded border border-indigo-500">
                  <p className="font-semibold">Flexible Lease Plan</p>
                  <p>Lower upfront cost, 24-month term with upgrade option.</p>
                  <p>Estimated Monthly Payment: ${(form.budget / form.term * 0.75).toFixed(2)}</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-center text-indigo-300">Toyota Models That Fit Your Budget</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {recommendedModels
                  .filter((car) => !form.budget || car.price <= form.budget * 1.1)
                  .map((car, i) => (
                    <div key={i} className="p-4 bg-gray-900/60 border border-indigo-500 rounded-lg shadow">
                      <img src={car.image} alt={car.name} className="rounded mb-3" />
                      <p className="font-semibold text-lg">{car.name}</p>
                      <p>{car.type}</p>
                      <p>Approx. Price: ${car.price.toLocaleString()}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </section>

        {/* Tips Section */}
        <section className="bg-gradient-to-br from-gray-800/50 to-black/50 p-6 rounded-2xl shadow-lg border border-indigo-500 max-w-3xl mx-auto mt-12 mb-10">
          <h1 className="text-2xl font-bold mb-4 text-indigo-300">Smart Tips for Financial Success</h1>
          <h2 className="text-2xl font-bold mb-4 text-indigo-300">For New Toyota Customers</h2>
          <ul className="list-disc ml-6 text-gray-300 space-y-2">
            <li>✨ Check Your Credit Score Early – Knowing your credit helps you choose the best financing or leasing plan.</li>
            <li>🌙 Set a Realistic Budget – Factor in down payment, monthly payments, insurance, and maintenance.</li>
            <li>🌠 Explore Incentives – Look for Toyota promotions, cash-back offers, or low-interest loans.</li>
            <li>☀️ Start Online Applications – Pre-approval can speed up the buying process at the dealership.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4 text-indigo-300">For Existing Toyota Users</h2>
          <ul className="list-disc ml-6 text-gray-300 space-y-2">
            <li>✨ Take Advantage of Loyalty Programs – Toyota often offers deals for returning customers or trade-ins.</li>
            <li>🌙 Maintain Regular Servicing – Helps keep warranty valid and vehicle value higher.</li>
            <li>🌠 Explore Upgrades – Check for hybrid/electric models if looking for long-term savings and environmental benefits.</li>
            <li>☀️ Track Payment History – Keeping payments on time improves credit and makes future financing easier.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
