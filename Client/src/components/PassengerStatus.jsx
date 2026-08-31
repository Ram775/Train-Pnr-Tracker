import {
  UserRound,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const PassengerStatus = ({ data }) => {
  const passenger = data?.PassengerStatus?.[0];

  if (!passenger) {
    return null;
  }

  const isConfirmed =
    passenger.BookingStatusNew === "CNF";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-[#17649d]">
            Passenger status
          </p>

          <h2 className="mt-1 flex items-center gap-1.5 text-[13px] font-bold text-[#17324d]">
            <UserRound size={14} />
            Passenger {passenger.Number || 1}
          </h2>
        </div>

        <span className="rounded-full bg-[#d9573f] px-2.5 py-1 text-[9px] font-bold text-white">
          {passenger.CurrentStatusNew || "—"}
        </span>
      </div>

      {/* Main Status */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-[#edf4f8] p-4">
          <p className="text-[9px] font-semibold uppercase text-slate-400">
            Booking status
          </p>

          <p className="mt-1 text-[15px] font-bold text-[#149467]">
            {passenger.BookingStatus || "—"}
          </p>

          <p className="mt-1 text-[9px] text-slate-500">
            Confirmed at booking
          </p>
        </div>

        <div className="rounded-xl bg-[#e7f2fc] p-4">
          <p className="text-[9px] font-semibold uppercase text-slate-400">
            Current status
          </p>

          <p className="mt-1 text-[15px] font-bold text-[#d9573f]">
            {passenger.CurrentStatus || "—"}
          </p>

          <p className="mt-1 text-[9px] text-slate-500">
            Cancellation or modification
          </p>
        </div>
      </div>

      {/* Small details */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <InfoBox
          label="Coach"
          value={passenger.BookingCoachId}
        />

        <InfoBox
          label="Berth"
          value={passenger.BookingBerthNo}
        />

        <InfoBox
          label="Berth type"
          value={passenger.BookingBerthCode}
        />

        <InfoBox
          label="Prediction"
          value={passenger.Prediction || "—"}
        />
      </div>

      {/* Details */}
      <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
        <Detail
          label="Booking coach ID"
          value={passenger.BookingCoachId || "—"}
        />

        <Detail
          label="Current coach / berth"
          value={`${passenger.CurrentCoachId || "—"} / ${
            passenger.CurrentBerthNo || "—"
          }`}
        />

        <Detail
          label="Booking berth no."
          value={passenger.BookingBerthNo || "—"}
        />

        <Detail
          label="Current berth code"
          value={passenger.CurrentBerthCode || "—"}
        />

        <Detail
          label="Booking status new"
          value={passenger.BookingStatusNew || "—"}
          green
        />

        <Detail
          label="Current status"
          value={passenger.CurrentStatusNew || "—"}
          red
        />

        <Detail
          label="Prediction percentage"
          value={
            passenger.PredictionPercentage
              ? `${passenger.PredictionPercentage}%`
              : "—"
          }
        />
      </div>
    </section>
  );
};

const InfoBox = ({ label, value }) => (
  <div className="rounded-lg border border-slate-200 px-3 py-3">
    <p className="text-[9px] text-slate-400">{label}</p>
    <p className="mt-1 text-[12px] font-bold text-[#17324d]">
      {value || "—"}
    </p>
  </div>
);

const Detail = ({ label, value, green, red }) => (
  <div className="flex justify-between gap-3 text-[9px]">
    <span className="text-slate-400">{label}</span>

    <span
      className={`font-semibold ${
        green
          ? "text-[#149467]"
          : red
          ? "text-[#d9573f]"
          : "text-slate-600"
      }`}
    >
      {value}
    </span>
  </div>
);

export default PassengerStatus;