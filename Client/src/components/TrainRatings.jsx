import { Star } from "lucide-react";

const TrainRatings = ({ data }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <Star
          size={15}
          className="text-[#17649d]"
        />

        <h2 className="text-[13px] font-bold text-[#17324d]">
          Train ratings
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Rating
          label="Overall"
          value={data?.Rating}
        />

        <Rating
          label="Food"
          value={data?.FoodRating}
        />

        <Rating
          label="Punctuality"
          value={data?.PunctualityRating}
        />

        <Rating
          label="Cleanliness"
          value={data?.CleanlinessRating}
        />
      </div>

      <p className="mt-3 text-[9px] text-slate-500">
        Based on{" "}
        <strong>
          {data?.RatingCount?.toLocaleString() || 0}
        </strong>{" "}
        ratings
      </p>
    </section>
  );
};

const Rating = ({ label, value }) => (
  <div className="rounded-xl bg-[#edf4f8] p-3">
    <p className="text-[9px] text-slate-500">
      {label}
    </p>

    <p className="mt-1 flex items-center gap-1 text-[12px] font-bold text-[#17324d]">
      <Star
        size={12}
        fill="currentColor"
        className="text-yellow-400"
      />

      {value || "—"}
    </p>
  </div>
);

export default TrainRatings;