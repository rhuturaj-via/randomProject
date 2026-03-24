import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Compass, MapPin, MoonStar, Sparkles, Star, Ticket, UtensilsCrossed } from 'lucide-react';
import clsx from 'clsx';
import Hero from './components/Hero';
import MarketCard from './components/MarketCard';
import StatCard from './components/StatCard';
import SectionTitle from './components/SectionTitle';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';

export default function App() {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMarkets = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await axios.get('/api/markets');
      setMarkets(data);
    } catch (err) {
      setError('The lanterns are dim right now. Try loading the atlas again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMarkets();
  }, []);

  const stats = useMemo(() => {
    const openLate = markets.filter((market) => market.closingHour >= 23).length;
    const avgPrice = markets.length
      ? Math.round(markets.reduce((sum, market) => sum + market.averageDishPrice, 0) / markets.length)
      : 0;

    return [
      { label: 'Curated markets', value: markets.length || '—', icon: Compass },
      { label: 'Open past 11 PM', value: openLate || '—', icon: MoonStar },
      { label: 'Average dish', value: avgPrice ? `$${avgPrice}` : '—', icon: Ticket },
    ];
  }, [markets]);

  return (
    <main className="min-h-screen">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-5 md:px-6">
        <div className="-mt-8 grid gap-4 md:grid-cols-3">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-5 md:px-6">
        <SectionTitle
          eyebrow="Tonight's route"
          title="A neon-soaked guide to unforgettable night markets"
          description="Each stop blends standout street food, live atmosphere, and a reason to linger after sunset."
        />

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={loadMarkets} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {markets.map((market, index) => (
              <MarketCard key={market.id} market={market} index={index} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-5 md:px-6">
        <div className="grid gap-5 rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-violet-950/20 backdrop-blur md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-aurora-300">Why it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Built for spontaneous evenings and hungry wanderers.</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist-200">
              Night Market Atlas is a compact inspiration board: discover where to go, what to eat, and how each market feels before you step outside.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {[
              { icon: UtensilsCrossed, title: 'Signature bites', text: 'Every market highlights the one dish locals insist you try first.' },
              { icon: MapPin, title: 'Neighborhood pulse', text: 'Quick location notes help you pair each stop with the right mood.' },
              { icon: Star, title: 'Atmosphere score', text: 'A simple vibe rating makes it easy to choose between mellow and electric.' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.35 }}
                className="rounded-2xl bg-ink-900/80 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-aurora-500/20 text-aurora-200">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-mist-300">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-4 py-8 text-center text-base text-mist-400 sm:px-5">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
          <Sparkles className="h-4 w-4 text-aurora-300" />
          Designed for late-night plans and bright city cravings.
        </p>
      </footer>
    </main>
  );
}
