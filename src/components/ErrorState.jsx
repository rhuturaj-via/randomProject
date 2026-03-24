import { AlertCircle, RefreshCcw } from 'lucide-react';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-[28px] border border-rose-400/20 bg-rose-500/10 p-6 text-center shadow-lg shadow-rose-950/20">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/20 text-rose-200">
        <AlertCircle className="h-7 w-7" />
      </div>
      <p className="mt-4 text-base leading-relaxed text-rose-100">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mx-auto mt-5 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-rose-400 px-5 py-3 text-base font-semibold text-rose-950 transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
      >
        <RefreshCcw className="h-5 w-5" />
        Retry
      </button>
    </div>
  );
}
