import { motion } from 'framer-motion';

export default function StatCard({ stat, index }) {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
      className="rounded-[24px] border border-white/10 bg-white/8 p-5 shadow-lg shadow-black/20 backdrop-blur"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aurora-500/20 text-aurora-200">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-mist-400">{stat.label}</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-white">{stat.value}</p>
        </div>
      </div>
    </motion.div>
  );
}
