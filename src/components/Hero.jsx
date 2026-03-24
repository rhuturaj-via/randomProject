import { motion } from 'framer-motion';
import { ArrowRight, Clock3, MapPinned, Music4 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="px-4 pb-12 pt-6 sm:px-5 md:px-6 md:pb-16 md:pt-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-ink-900 via-violet-950 to-ink-950 shadow-2xl shadow-violet-950/30">
        <div className="grid gap-8 px-5 py-8 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-12">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-base text-mist-100">
              <span className="h-2.5 w-2.5 rounded-full bg-aurora-300" />
              Fresh picks for your next after-dark food crawl
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Night Market Atlas
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-200 md:text-lg">
              A moody, mobile-first showcase of dream night markets with signature dishes, neighborhood notes, and atmosphere scores.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-aurora-500 px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
                Explore the route
                <ArrowRight className="h-5 w-5" />
              </a>
              <div className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-base text-mist-100">
                Best viewed with an appetite
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, delay: 0.1 }} className="grid gap-4">
            {[
              { icon: Clock3, title: 'Late hours', text: 'Handpicked spots that stay lively well past dinner.' },
              { icon: MapPinned, title: 'City snapshots', text: 'Each card captures the neighborhood energy in one glance.' },
              { icon: Music4, title: 'Atmosphere first', text: 'From jazz corners to neon alleys, choose your vibe.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sunset-500/20 text-sunset-200">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                    <p className="mt-1 text-base leading-relaxed text-mist-300">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
