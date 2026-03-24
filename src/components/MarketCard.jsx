import { motion } from 'framer-motion';
import { Clock3, Flame, MapPin, Star } from 'lucide-react';
import clsx from 'clsx';

export default function MarketCard({ market, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
      className="overflow-hidden rounded-[28px] bg-white/6 shadow-xl shadow-black/20 ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className={clsx('h-2 w-full', market.vibeScore >= 9 ? 'bg-aurora-400' : 'bg-sunset-400')} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-aurora-300">{market.city}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">{market.name}</h3>
          </div>
          <div className="rounded-full bg-white/10 px-3 py-2 text-base font-semibold text-mist-100">
            {market.vibeLabel}
          </div>
        </div>

        <p className="mt-4 text-base leading-relaxed text-mist-300">{market.description}</p>

        <div className="mt-5 grid gap-3 text-base text-mist-200">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-sunset-300" />
            <span>{market.neighborhood}</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock3 className="h-5 w-5 text-sunset-300" />
            <span>Open until {market.closingHour}:00</span>
          </div>
          <div className="flex items-center gap-3">
            <Flame className="h-5 w-5 text-sunset-300" />
            <span>Must try: {market.signatureDish}</span>
          </div>
          <div className="flex items-center gap-3">
            <Star className="h-5 w-5 text-sunset-300" />
            <span>{market.vibeScore}/10 atmosphere score</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-ink-900/80 px-4 py-3 text-base">
          <span className="text-mist-300">Average dish</span>
          <span className="font-semibold text-white">${market.averageDishPrice}</span>
        </div>
      </div>
    </motion.article>
  );
}
