import { useState } from "react";
import { Search, TrainFront, LoaderCircle, AlertCircle } from "lucide-react";
import { getPnrStatus } from "../services/pnrService";

const PnrSearch = ({ onResult, setLoading, loading}) => {
  const [pnr, setPnr] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const value = pnr.trim();

    if (!/^\d{10}$/.test(value)) {
      setError("Please enter a valid 10 digit PNR number.");
      return;
    }

    try {
      setError("");
      setLoading(true);

      const response = await getPnrStatus(value);
      const result = response?.data?.data || null;

      if (!result) {
        throw new Error("PNR data was not received from server.");
      }

      onResult(result);
    } catch (err) {
      console.error("PNR Search Error:", err);

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to fetch PNR status.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mx-auto max-w-2xl text-center">
        {/* Icon */}
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf3fb] text-[#075b99]">
          <TrainFront size={25} />
        </div>

        <h2 className="mt-3 text-[18px] font-bold text-[#17324d]">
          Check PNR Status
        </h2>

        <p className="mt-1 text-[11px] text-slate-400">
          Enter your 10 digit PNR number to view your latest journey details.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={pnr}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");

                  setPnr(value);
                  setError("");
                }}
                placeholder="Enter 10 digit PNR number"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-[12px] font-medium text-[#17324d] outline-none transition placeholder:text-slate-400 focus:border-[#075b99] focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={pnr.length !== 10}
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#075b99] px-6 text-[11px] font-bold text-white transition hover:bg-[#064f85] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <LoaderCircle size={14} className="animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <Search size={14} />
                  Check PNR
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error */}
        {error && (
          <div className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-[10px] font-medium text-red-600">
            <AlertCircle size={13} />
            {error}
          </div>
        )}

        {/* Helper */}
        <p className="mt-3 text-[9px] text-slate-400">
          PNR must contain exactly 10 digits.
        </p>
      </div>
    </section>
  );
};

export default PnrSearch;
