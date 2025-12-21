import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { Navbar } from "@/components/Navbar";
import { BentoGrid } from "@/components/BentoGrid";
import { SolanaTicker } from "@/components/SolanaTicker";

export default function Home() {
  return (
    <main className="min-h-screen solana-gradient-bg text-solana-text selection:bg-solana-purple selection:text-white pb-20 overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <Section className="flex flex-col items-center text-center pt-40 pb-32 md:pt-48 md:pb-32 relative z-10">
        <div className="animate-fade-in-up">
          <h1 className="text-6xl md:text-[8rem] font-black mb-8 tracking-tighter text-white leading-[0.95] drop-shadow-2xl">
            JUST FUCKING USE <br className="hidden md:block" /> <span className="solana-gradient-text">SOLANA.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed tracking-wide opacity-0 animate-fade-in-up delay-100">
            Ship real apps with sub‑second UX, fraction‑of‑a‑cent fees, and tooling that doesn’t hate you. Stop debating blockspace on X and just build something that fucking works.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up delay-200">
            <Button href="https://blueshift.gg/" variant="primary">
              START BUILDING
            </Button>
            <Button href="https://solana.com/ecosystem" variant="primary" className="!bg-black !border !border-white text-white hover:!bg-white hover:!text-black">
              READ DOCS
            </Button>
          </div>
          <p className="mt-16 text-xs text-gray-500 max-w-2xl mx-auto font-mono uppercase tracking-[0.2em] opacity-0 animate-fade-in-up delay-300">
            Powering tools and integrations from companies all around the world
          </p>
        </div>
      </Section>

      <SolanaTicker />

      {/* Bento Grid Section */}
      <Section id="features" className="mt-20">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white mb-6">Mass Adoption Ready</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Performant, energy efficient, and scalable. Solana is the best environment for your specific application.
          </p>
        </div>
        <BentoGrid />
      </Section>

      {/* How to Start with Glass Panel */}
      <Section id="start" className="mt-32 relative z-10">
        <div className="glass-panel rounded-[2.5rem] p-8 md:p-20 max-w-6xl mx-auto border border-white/5 shadow-2xl backdrop-blur-3xl">
          <div className="mb-16 text-center">
            <div className="text-sm font-mono text-solana-purple uppercase tracking-widest mb-4">Onboarding</div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">How to Fucking Start</h2>
          </div>
          <div className="grid gap-12 max-w-4xl mx-auto">
            <Step number="1" title="Get a Wallet" description={
              <>Install <a href="https://phantom.app" className="text-solana-purple hover:text-white transition-colors">Phantom</a> or <a href="https://backpack.app" className="text-solana-green hover:text-white transition-colors">Backpack</a>. It takes two minutes. Don't be lazy.</>
            } />
            <Step number="2" title="Set up your dev environment" description={
              <>Follow <a href="https://solana.com/docs/intro/installation" className="text-solana-purple hover:text-white transition-colors">Solana’s installation</a> guide. Use devnet while you’re learning. Then run a local validator when you want fast tests and zero bullshit latency.</>
            } />
            <Step number="3" title="Pick a client SDK (and stop overthinking it)" description={
              <div className="mt-4">
                <div className="bg-black/50 p-4 rounded-lg border border-white/10 font-mono text-sm text-gray-300 mb-2">
                  <span className="text-solana-green">pnpm add</span> @solana/kit
                </div>
                <div className="text-gray-500 text-xs">Or legacy: <span className="font-mono">pnpm add @solana/web3.js</span></div>
              </div>
            } />
            <Step number="4" title="Watch the Breakpoint Talks" description={
              <>If you want to know what the smartest people in the room are actually building, go through the <a href="https://www.youtube.com/watch?v=y2JLwcM-prU&list=PLilwLeBwGuK5yeFH0YLgETacO-Gz4fjml&index=27" className="text-solana-purple hover:text-white transition-colors">Breakpoint playlist</a>. Stop guessing and start knowing.</>
            } />
          </div>
        </div>
      </Section>

      {/* Common Excuses Section */}
      <Section id="faq" className="mt-32 mb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-16 text-center">Common Excuses</h2>
          <div className="space-y-6">
            <FAQItem question="But is it decentralized?" answer="Yes. It’s a permissionless PoS network with a real validator set. If your bar is “perfect in theory”, you’ll never ship anything in practice." />
            <FAQItem question="What about the outages?" answer="Build like an adult: retries, good RPC, proper confirmation, and sane prioritization during spikes. Don’t blame the chain because you wrote “await sendTransaction” and prayed." />
            <FAQItem question="Rust is too hard." answer="Use Anchor if you want sane ergonomics. Use programs only when you need programs. A lot of apps are just clients + accounts + tokens + a couple instructions. Calm down." />
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="mt-32 py-20 px-6 border-t border-white/5 bg-black/50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-sm text-gray-500">
          <div className="col-span-1">
            <div className="text-white font-bold text-xl uppercase mb-6 tracking-tighter">Solana</div>
            <p className="mb-4">Not affiliated with Solana Foundation. Just tired of slow blockchains.</p>
            <p className="text-xs opacity-50">Built with Next.js, Tailwind, and a lot of caffeine.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Solana</h4>
            <ul className="space-y-4">
              <li><a href="https://solana.org/grants" className="hover:text-white transition-colors">Grants</a></li>
              <li><a href="https://break.solana.com/" className="hover:text-white transition-colors">Break Solana</a></li>
              <li><a href="https://solana.com/branding" className="hover:text-white transition-colors">Media Kit</a></li>
              <li><a href="https://jobs.solana.com/" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Get Connected</h4>
            <ul className="space-y-4">
              <li><a href="https://solana.com/ecosystem" className="hover:text-white transition-colors">Ecosystem</a></li>
              <li><a href="https://solana.com/news" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="https://solana.com/newsletter" className="hover:text-white transition-colors">Newsletter</a></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="text-white font-bold mb-6">Links</h4>
            <ul className="space-y-4">
              <li><a href="https://solana.com/docs" className="hover:text-white transition-colors">Docs</a></li>
              <li><a href="https://solana.com/docs/core/tokens" className="hover:text-white transition-colors">Token Extensions</a></li>
              <li><a href="https://www.youtube.com/solana" className="hover:text-white transition-colors">Breakpoint Talks</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Step({ number, title, description }: { number: string; title: string, description?: React.ReactNode }) {
  return (
    <div className="flex gap-6 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
      <div className="text-4xl font-black text-solana-green/50 group-hover:text-solana-green transition-colors">{number}</div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <div className="text-gray-400 text-lg leading-relaxed">{description}</div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-default group">
      <h3 className="text-xl font-bold mb-3 text-gray-200 group-hover:text-solana-purple transition-colors">{question}</h3>
      <p className="text-gray-500 text-lg font-light leading-relaxed group-hover:text-gray-400 transition-colors">{answer}</p>
    </div>
  );
}
