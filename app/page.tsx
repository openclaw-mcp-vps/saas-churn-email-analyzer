export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          AI-Powered Churn Analysis
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Turn Cancellation Emails Into{" "}
          <span className="text-[#58a6ff]">Retention Wins</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ChurnLens reads your cancellation emails, categorizes churn reasons with NLP, and surfaces actionable retention strategies — so you stop losing customers you could have saved.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Analyzing for $15/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          <div>
            <p className="text-2xl font-bold text-white">94%</p>
            <p className="text-xs text-[#8b949e] mt-1">Categorization accuracy</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">2 min</p>
            <p className="text-xs text-[#8b949e] mt-1">Setup via email forward</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">3x</p>
            <p className="text-xs text-[#8b949e] mt-1">Avg. retention improvement</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl p-8 bg-[#161b22] text-center">
          <p className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited cancellation email analysis",
              "AI churn reason categorization",
              "Retention strategy recommendations",
              "Dashboard with trend analytics",
              "Email forwarding + REST API",
              "CSV export of all insights",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started — $15/mo
          </a>
          <p className="mt-3 text-xs text-[#484f58]">7-day free trial included</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does ChurnLens receive cancellation emails?",
              a: "Simply forward your cancellation emails to your unique ChurnLens inbox address, or connect via our REST API. Setup takes under two minutes."
            },
            {
              q: "What churn categories does the AI detect?",
              a: "ChurnLens identifies 12+ categories including pricing concerns, missing features, competitor switches, poor onboarding, and more — with confidence scores for each."
            },
            {
              q: "Is my customer data kept private?",
              a: "Yes. Emails are processed in-memory and only anonymized insights are stored. We never sell or share your data, and you can delete everything at any time."
            }
          ].map(({ q, a }) => (
            <details
              key={q}
              className="border border-[#21262d] rounded-lg bg-[#161b22] group"
            >
              <summary className="cursor-pointer px-5 py-4 font-semibold text-[#c9d1d9] text-sm list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg leading-none">+</span>
              </summary>
              <p className="px-5 pb-4 text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} ChurnLens. All rights reserved.
      </footer>
    </main>
  );
}
