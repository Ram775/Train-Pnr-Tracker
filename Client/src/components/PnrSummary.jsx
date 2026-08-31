import { ClipboardList } from "lucide-react";

const PnrSummary = ({ data }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <ClipboardList
          size={15}
          className="text-[#17649d]"
        />

        <h2 className="text-[13px] font-bold text-[#17324d]">
          PNR summary
        </h2>
      </div>

      <SummaryRow
        label="PNR number"
        value={data?.Pnr}
      />

      <SummaryRow
        label="Chart prepared"
        value={data?.ChartPrepared ? "Yes" : "No"}
        badge
      />

      <SummaryRow
        label="Quota"
        value={data?.Quota}
      />

      <SummaryRow
        label="Passengers"
        value={data?.PassengerCount}
      />

      <SummaryRow
        label="Train cancelled"
        value={data?.TrainCancelledFlag ? "Yes" : "No"}
        badge
        success={!data?.TrainCancelledFlag}
      />
    </section>
  );
};

const SummaryRow = ({
  label,
  value,
  badge,
  success,
}) => (
  <div className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0">
    <span className="text-[9px] text-slate-400">
      {label}
    </span>

    {badge ? (
      <span
        className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
          success
            ? "bg-[#149467] text-white"
            : "bg-[#edf2f6] text-slate-600"
        }`}
      >
        {value}
      </span>
    ) : (
      <span className="text-[10px] font-bold text-[#17324d]">
        {value || "—"}
      </span>
    )}
  </div>
);

export default PnrSummary;