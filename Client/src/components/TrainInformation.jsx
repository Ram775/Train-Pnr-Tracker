import { TrainFront } from "lucide-react";

const TrainInformation = ({ data }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-[#17649d]">
            Train information
          </p>

          <h2 className="mt-1 text-[13px] font-bold text-[#17324d]">
            {data?.TrainName || "—"}
          </h2>
        </div>

        <TrainFront
          size={16}
          className="text-[#17649d]"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
        <Info label="Train no." value={data?.TrainNo} />
        <Info label="Class" value={data?.Class} />

        <Info label="Journey date" value={data?.Doj} />
        <Info
          label="Booking date"
          value={data?.BookingDate}
        />

        <Info
          label="Departure"
          value={data?.DepartureTime}
        />

        <Info
          label="Arrival"
          value={data?.ArrivalTime}
        />

        <Info
          label="Duration"
          value={data?.Duration}
        />

        <Info
          label="Train status"
          value={data?.TrainStatus || "—"}
        />
      </div>
    </section>
  );
};

const Info = ({ label, value }) => (
  <div>
    <p className="text-[9px] text-slate-400">
      {label}
    </p>

    <p className="mt-1 text-[10px] font-bold text-[#17324d]">
      {value || "—"}
    </p>
  </div>
);

export default TrainInformation;