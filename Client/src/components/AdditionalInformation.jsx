import { Info } from "lucide-react";

const AdditionalInformation = ({ data }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-2">
        <Info
          size={15}
          className="text-[#17649d]"
        />

        <h2 className="text-[13px] font-bold text-[#17324d]">
          Additional information
        </h2>
      </div>

      <div className="mt-4 space-y-3">
        <Row
          label="Expected platform"
          value={data?.ExpectedPlatformNo || "—"}
        />

        <Row
          label="Has pantry"
          value={data?.HasPantry ? "Yes" : "No"}
        />

        <Row
          label="Opt Vikalp"
          value={data?.OptVikalp ? "Yes" : "No"}
        />

        <Row
          label="Train cancelled"
          value={data?.TrainCancelledFlag ? "Yes" : "No"}
          success={!data?.TrainCancelledFlag}
        />

        <Row
          label="Chart prepared"
          value={data?.ChartPrepared ? "Yes" : "No"}
        />
      </div>
    </section>
  );
};

const Row = ({
  label,
  value,
  success,
}) => (
  <div className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0">
    <span className="text-[9px] text-slate-400">
      {label}
    </span>

    <span
      className={`text-[10px] font-bold ${
        success
          ? "text-[#149467]"
          : "text-[#315774]"
      }`}
    >
      {value}
    </span>
  </div>
);

export default AdditionalInformation;