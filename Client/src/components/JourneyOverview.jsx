import {
  MapPin,
  Flag,
  TrainFront,
  Clock3,
} from "lucide-react";

const JourneyOverview = ({ data }) => {
  const fromName =
    data?.BoardingStationName ||
    data?.SourceName ||
    data?.From ||
    "—";

  const toName =
    data?.DestinationName ||
    data?.ReservationUptoName ||
    data?.To ||
    "—";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Heading */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold text-[#17649d]">
            Journey overview
          </p>

          <h2 className="mt-1 text-[13px] font-bold text-[#17324d]">
            {fromName} to {toName}
          </h2>

          <p className="mt-1 text-[10px] text-slate-400">
            Boarding at {data?.From || "—"} ·{" "}
            {data?.Doj || "—"}
          </p>
        </div>

        <span className="rounded-full bg-[#edf5fb] px-3 py-1 text-[10px] font-bold text-[#244d6c]">
          {data?.Duration || "—"}
        </span>
      </div>

      {/* Route */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Departure */}
        <div className="flex-1 rounded-xl bg-[#edf4f8] p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold text-[#17649d]">
            <MapPin size={13} />
            Departure
          </div>

          <p className="text-[18px] font-bold text-[#17324d]">
            {data?.DepartureTime || "—"}
          </p>

          <p className="mt-1 text-[10px] font-bold text-[#17324d]">
            {fromName}
          </p>

          <p className="mt-0.5 text-[9px] text-slate-400">
            {data?.From || "—"} · Bhopal, Madhya Pradesh
          </p>
        </div>

        {/* Train icon */}
        <div className="hidden items-center justify-center sm:flex">
          <TrainFront
            size={19}
            className="text-[#075b99]"
          />
        </div>

        {/* Arrival */}
        <div className="flex-1 rounded-xl bg-[#e7f2fc] p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold text-[#17649d]">
            <Flag size={13} />
            Arrival
          </div>

          <p className="text-[18px] font-bold text-[#17324d]">
            {data?.ArrivalTime || "—"}
          </p>

          <p className="mt-1 text-[10px] font-bold text-[#17324d]">
            {toName}
          </p>

          <p className="mt-0.5 text-[9px] text-slate-400">
            {data?.To || "—"} · Madhya Pradesh
          </p>
        </div>
      </div>

      {/* Train */}
      <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-[#f7faff] px-3 py-3">
        <div>
          <p className="text-[11px] font-bold text-[#17324d]">
            {data?.TrainNo || "—"} ·{" "}
            {data?.TrainName || "—"}
          </p>

          <p className="mt-0.5 text-[9px] text-slate-400">
            {data?.Class === "SL"
              ? "Sleeper class"
              : data?.Class || "—"}{" "}
            · {data?.Quota || "—"} quota
          </p>
        </div>

        <span className="text-[#17649d]">
          →
        </span>
      </div>
    </section>
  );
};

export default JourneyOverview;