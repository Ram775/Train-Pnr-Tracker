import { IndianRupee, Receipt } from "lucide-react";

const FareDetails = ({ data }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IndianRupee
            size={15}
            className="text-[#17649d]"
          />

          <h2 className="text-[13px] font-bold text-[#17324d]">
            Fare details
          </h2>
        </div>

        <Receipt
          size={14}
          className="text-slate-400"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <FareBox
          label="Booking fare"
          value={data?.BookingFare}
        />

        <FareBox
          label="Ticket fare"
          value={data?.TicketFare}
        />
      </div>
    </section>
  );
};

const FareBox = ({ label, value }) => (
  <div className="rounded-xl bg-[#edf4f8] p-3">
    <p className="text-[9px] text-slate-400">
      {label}
    </p>

    <p className="mt-1 text-[16px] font-bold text-[#17324d]">
      ₹{value || 0}
    </p>
  </div>
);

export default FareDetails;