import { AlertCircle } from "lucide-react";

const StatusGuidance = ({ data }) => {
  const status =
    data?.PassengerStatus?.[0]?.CurrentStatusNew ||
    data?.PassengerStatus?.[0]?.CurrentStatus ||
    "—";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <AlertCircle
          size={15}
          className="text-[#d9573f]"
        />

        <h2 className="text-[13px] font-bold text-[#17324d]">
          Status guidance
        </h2>
      </div>

      <div className="rounded-xl bg-[#edf4f8] px-4 py-3">
        <p className="text-[9px] leading-5 text-slate-600">
          <strong>{status}</strong> indicates a cancellation
          or modification in the current booking status.
          Please verify the latest status with the railway
          authority before travel.
        </p>
      </div>
    </section>
  );
};

export default StatusGuidance;