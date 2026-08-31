import {
  TrainFront,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const Header = ({ onRefresh, loading }) => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-3 sm:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#075b99] text-white shadow-sm">
            <TrainFront size={20} strokeWidth={2.2} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[17px] font-bold leading-5 text-[#17324d]">
                PNR Status
              </h1>

              <span className="inline-flex items-center gap-1 rounded-full bg-[#149467] px-2 py-0.5 text-[9px] font-bold text-white">
                <CheckCircle2 size={10} />
                Confirmed booking
              </span>
            </div>

            <p className="mt-0.5 text-[10px] text-slate-500">
              Live journey details for your railway reservation
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-[9px] text-slate-400">
              Last updated
            </p>

            <p className="text-[10px] font-bold text-slate-700">
              03 Sep 2026, 10:20 AM
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={13}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;