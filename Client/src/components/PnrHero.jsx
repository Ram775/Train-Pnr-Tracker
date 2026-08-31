import {
  Ticket,
  CalendarDays,
  Layers3,
  Clock3,
} from "lucide-react";

const PnrHero = ({ data }) => {
  return (
    <section className="overflow-hidden rounded-xl bg-gradient-to-r from-[#075b99] to-[#286a9f] px-5 py-5 text-white shadow-sm sm:px-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        {/* PNR */}
        <div>
          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-medium text-blue-100">
            <Ticket size={13} />
            Railway reservation
          </div>

          <h2 className="text-[29px] font-bold leading-none tracking-wide sm:text-[32px]">
            {data?.Pnr || "—"}
          </h2>

          <p className="mt-2 text-[10px] text-blue-100">
            PNR number · Booked{" "}
            {data?.BookingDate || "—"} ·{" "}
            {data?.Quota === "GN"
              ? "General quota"
              : data?.Quota || "—"}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="min-w-[115px] rounded-xl bg-white px-4 py-3 text-[#17324d]">
            <div className="mb-1 flex items-center gap-1 text-[9px] text-slate-400">
              <CalendarDays size={11} />
              Journey date
            </div>

            <p className="text-[12px] font-bold">
              {data?.Doj || "—"}
            </p>
          </div>

          <div className="min-w-[100px] rounded-xl bg-white px-4 py-3 text-[#17324d]">
            <div className="mb-1 flex items-center gap-1 text-[9px] text-slate-400">
              <Layers3 size={11} />
              Expected platform
            </div>

            <p className="text-[12px] font-bold">
              {data?.ExpectedPlatformNo || "—"}
            </p>
          </div>

          <div className="min-w-[105px] rounded-xl bg-white px-4 py-3 text-[#17324d]">
            <div className="mb-1 flex items-center gap-1 text-[9px] text-slate-400">
              <Clock3 size={11} />
              Chart status
            </div>

            <p className="text-[12px] font-bold">
              {data?.ChartPrepared
                ? "Prepared"
                : "Not prepared"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PnrHero;