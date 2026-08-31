import { TrainFront } from "lucide-react";

const CoachPosition = ({ data }) => {
  const coachPosition = data?.CoachPosition || "";

  const coaches = coachPosition
    .split(" ")
    .filter(Boolean);

  const currentCoach =
    data?.PassengerStatus?.[0]?.BookingCoachId;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-[#17649d]">
            Coach position
          </p>

          <h2 className="mt-1 text-[13px] font-bold text-[#17324d]">
            Your coach is {currentCoach || "—"}
          </h2>
        </div>

        <span className="rounded-full bg-[#eaf3fb] px-3 py-1 text-[9px] font-bold text-[#315774]">
          {data?.Class === "SL"
            ? "Sleeper coach"
            : `${data?.Class || ""} coach`}
        </span>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex min-w-max items-center gap-1.5">
          {coaches.map((coach, index) => {
            const active =
              coach === currentCoach;

            return (
              <div
                key={`${coach}-${index}`}
                className="flex items-center gap-1.5"
              >
                <div
                  className={`flex h-7 min-w-8 items-center justify-center rounded-lg px-2 text-[9px] font-bold ${
                    active
                      ? "bg-[#075b99] text-white shadow-sm"
                      : "bg-[#edf4f8] text-[#315774]"
                  }`}
                >
                  {coach}
                </div>

                {index !== coaches.length - 1 && (
                  <span className="text-[9px] text-slate-300">
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoachPosition;