import { motion } from 'framer-motion';

export default function LoadingState() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <motion.div
          key={item}
          animate={{ opacity: [0.45, 0.8, 0.45] }}
          transition={{ repeat: Infinity, duration: 1.4, delay: item * 0.1 }}
          className="h-72 rounded-[28px] bg-white/8"
        />
      ))}
    </div>
  );
}
