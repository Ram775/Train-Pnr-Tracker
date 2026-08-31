import {
  SlidersHorizontal,
} from "lucide-react";

const ReservationDetails = ({ data }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-2">
        <SlidersHorizontal
          size={15}
          className="text-[#17649d]"
        />

        <h2 className="text-[13px] font-bold text-[#17324d]">
          Reservation
        </h2>
      </div>

      <div className="mt-4 space-y-4">
        <Item
          label="Boarding point"
          value={`${data?.From || "—"} · ${
            data?.BoardingStationName || "—"
          }`}
        />

        <Item
          label="Reservation upto"
          value={`${data?.To || "—"} · ${
            data?.ReservationUptoName || "—"
          }`}
        />

        <Item
          label="Route"
          value={`${data?.From || "—"} → ${
            data?.To || "—"
          }`}
        />
      </div>
    </section>
  );
};

const Item = ({ label, value }) => (
  <div>
    <p className="text-[9px] text-slate-400">
      {label}
    </p>

    <p className="mt-1 text-[10px] font-bold leading-4 text-[#17324d]">
      {value}
    </p>
  </div>
);

export default ReservationDetails;