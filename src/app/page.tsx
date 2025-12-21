import { Button } from "@/components/Button";
import { Section } from "@/components/Section";

export default function Home() {
  return (
    <main className="min-h-screen solana-gradient-bg text-solana-text selection:bg-solana-purple selection:text-white pb-20 overflow-hidden">
      <Section className="flex flex-col items-center text-center pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="animate-fade-in-up">
          <h1 className="text-7xl md:text-[10rem] font-black mb-8 tracking-tighter text-white leading-[0.9] drop-shadow-2xl">
            JUST FUCKING USE <br className="hidden md:block" /> <span className="solana-gradient-text">SOLANA</span>.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed tracking-wide opacity-0 animate-fade-in-up delay-100">
            Ship real apps with sub‑second UX, fraction‑of‑a‑cent fees, and tooling that doesn’t hate you. Stop debating blockspace on X and just build something that fucking works.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center opacity-0 animate-fade-in-up delay-200">
            <Button href="https://blueshift.gg/" variant="primary">
              Start Building Now
            </Button>
            <Button href="https://solana.com/developers" variant="secondary">
              Developer Resources
            </Button>
          </div>
          <p className="mt-16 text-xs text-gray-500 max-w-2xl mx-auto font-mono uppercase tracking-[0.2em] opacity-0 animate-fade-in-up delay-300">
            Want to see where the network is actually heading? <a className="hover:text-solana-green transition-colors underline decoration-solana-green/30 underline-offset-4" href="https://www.youtube.com/watch?v=y2JLwcM-prU&list=PLilwLeBwGuK5yeFH0YLgETacO-Gz4fjml&index=27">Watch Breakpoint</a>
          </p>
        </div>
      </Section>

      {/* Why Section */}
      <Section id="why" className="relative z-10">
        <div className="text-center mb-20 opacity-0 animate-fade-in-up delay-300">
          <div className="text-sm font-mono text-solana-green uppercase tracking-widest mb-4">Features</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">Why Solana?</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Feature
            title="Sub‑second UX"
            description="Fast slots and quick confirmation means your app feels like a normal product, not a science project."
            delay="delay-100"
          />
          <Feature
            title="Fees that don’t bully you"
            description="No $40 swaps, no “gas wars”, no UX hostage situation. You can actually do micro‑stuff."
            delay="delay-200"
          />
          <Feature
            title="Firedancer Speed"
            description="The new independent validator client is rewriting the game. 1M+ TPS in testing means the floor is moving up whether you’re ready or not."
            delay="delay-300"
          />
          <Feature
            title="Token Extensions"
            description="Use Token‑2022 extensions (metadata, transfer fees, transfer hooks, confidential transfer, etc.) instead of duct‑taping custom token logic."
            delay="delay-100"
          />
        </div>
      </Section>

      {/* How to Start Section */}
      <Section id="start" className="mt-32 relative z-10">
        <div className="glass-panel rounded-[2.5rem] p-8 md:p-20 max-w-6xl mx-auto border border-white/5 shadow-2xl backdrop-blur-3xl">
          <div className="text-center mb-16">
            <div className="text-sm font-mono text-solana-purple uppercase tracking-widest mb-4">Onboarding</div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">How to Fucking Start</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <Step number="01" title="Get a Wallet">
              Install <a href="https://phantom.app" className="font-bold text-white hover:text-solana-purple transition-colors">Phantom</a> or <a href="https://backpack.app" className="font-bold text-white hover:text-solana-green transition-colors">Backpack</a>. It takes two minutes. Don't be lazy.
            </Step>
            <Step number="02" title="Set up your dev environment">
              Follow <a href="https://solana.com/docs/intro/installation" className="font-bold text-white hover:text-solana-purple transition-colors">Solana’s installation</a> guide. Use devnet while you’re learning. Then run a local validator when you want fast tests and zero bullshit latency.
            </Step>
            <Step number="03" title="Pick a client SDK (and stop overthinking it)">
              <div className="bg-black/40 p-6 rounded-xl border border-white/5 mt-4 font-mono text-sm relative group hover:border-white/10 transition-colors">
                <div className="absolute top-4 right-4 text-xs text-gray-600">BASH</div>
                <code className="text-solana-green">pnpm add @solana/kit</code>
                <div className="mt-2 text-gray-500 text-xs">
                  Or legacy: <span className="text-gray-600">pnpm add @solana/web3.js</span>
                </div>
              </div>
            </Step>
            <Step number="04" title="Watch the Breakpoint Talks">
              <div className="text-gray-400 text-lg leading-relaxed font-light">
                If you want to know what the smartest people in the room are actually building, go through the <a href="https://www.youtube.com/watch?v=y2JLwcM-prU&list=PLilwLeBwGuK5yeFH0YLgETacO-Gz4fjml&index=27" className="font-bold text-white hover:text-solana-purple transition-colors">Breakpoint playlist</a>. Stop guessing and start knowing.
              </div>
            </Step>
          </div>
        </div>
      </Section>

      {/* FAQ / Excuses Section */}
      <Section id="faq" className="mt-40 mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tighter text-white/90">Common Excuses</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <FAQItem
            question="But is it decentralized?"
            answer="Yes. It’s a permissionless PoS network with a real validator set. If your bar is “perfect in theory”, you’ll never ship anything in practice."
          />
          <FAQItem
            question="What about the outages?"
            answer="Build like an adult: retries, good RPC, proper confirmation, and sane prioritization during spikes. Don’t blame the chain because you wrote “await sendTransaction” and prayed."
          />
          <FAQItem
            question="Rust is too hard."
            answer="Use Anchor if you want sane ergonomics. Use programs only when you need programs. A lot of apps are just clients + accounts + tokens + a couple instructions. Calm down."
          />
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-600 font-mono text-xs uppercase tracking-widest relative z-10">
        <p className="mb-4">
          Not affiliated with Solana Foundation. Just tired of slow blockchains.
        </p>
        <p className="mb-6 space-x-6">
          <a className="hover:text-solana-green transition-colors" href="https://solana.com/docs">Docs</a>
          <a className="hover:text-solana-green transition-colors" href="https://solana.com/docs/tokens/extensions">Token Extensions</a>
          <a className="hover:text-solana-green transition-colors" href="https://www.youtube.com/watch?v=y2JLwcM-prU&list=PLilwLeBwGuK5yeFH0YLgETacO-Gz4fjml&index=27">Breakpoint Talks</a>
        </p>
        <p className="opacity-30">Built with Next.js & Tailwind.</p>
      </footer>
    </main>
  );
}

function Feature({ title, description, delay = "" }: { title: string; description: string, delay?: string }) {
  return (
    <div className={`glass-card p-10 rounded-2xl group cursor-default opacity-0 animate-fade-in-up ${delay}`}>
      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-solana-green transition-colors">{title}</h3>
      <p className="text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors">{description}</p>
    </div>
  );
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-8 group md:items-start pl-4 md:pl-0 border-l border-white/5 md:border-none pb-12 md:pb-0 last:pb-0 last:border-none">
      <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 items-center justify-center font-mono text-xl text-solana-purple group-hover:scale-110 group-hover:border-solana-purple/50 group-hover:bg-solana-purple/10 group-hover:shadow-[0_0_40px_-10px_rgba(153,69,255,0.3)] transition-all duration-500">
        {number}
      </div>
      <div className="pt-2 relative">
        <div className="md:hidden absolute -left-[2.25rem] top-0 w-8 h-8 rounded-full bg-solana-purple/20 border border-solana-purple text-xs flex items-center justify-center text-solana-purple font-mono">
          {number}
        </div>
        <h3 className="text-2xl font-bold mb-3 text-white tracking-tight">{title}</h3>
        <div className="text-gray-400 text-lg leading-relaxed font-light">{children}</div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-pointer group">
      <h3 className="text-xl font-bold mb-3 text-gray-200 group-hover:text-solana-purple transition-colors">{question}</h3>
      <p className="text-gray-500 text-lg font-light group-hover:text-gray-400 transition-colors">{answer}</p>
    </div>
  );
}
