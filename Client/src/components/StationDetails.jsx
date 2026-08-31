import {
  MapPin,
  Flag,
  Bookmark,
} from "lucide-react";

const StationDetails = ({ data }) => {
  return (
    <section>
      <div className="mb-3">
        <p className="text-[10px] font-bold text-[#17649d]">
          Station details
        </p>

        <h2 className="mt-1 text-[13px] font-bold text-[#17324d]">
          Route metadata
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StationCard
          title="Source station"
          icon={MapPin}
          station={
            data?.BoardingStationName ||
            data?.SourceName
          }
          details={data?.FromDetails}
          fallbackCode={data?.From}
        />

        <StationCard
          title="Destination station"
          icon={Flag}
          station={
            data?.DestinationName ||
            data?.ReservationUptoName
          }
          details={data?.ToDetails}
          fallbackCode={data?.To}
        />

        <StationCard
          title="Reservation upto"
          icon={Bookmark}
          station={data?.ReservationUptoName}
          details={data?.ReservationUptoDetails}
          fallbackCode={data?.ReservationUpto}
        />
      </div>
    </section>
  );
};

const StationCard = ({
  title,
  icon: Icon,
  station,
  details,
  fallbackCode,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold text-[#17649d]">
          {title}
        </p>

        <Icon
          size={16}
          className="text-[#17649d]"
        />
      </div>

      <h3 className="mt-2 text-[12px] font-bold uppercase text-[#17324d]">
        {station || "—"}
      </h3>

      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        <Detail
          label="Code"
          value={
            details?.stationCode ||
            fallbackCode ||
            "—"
          }
        />

        <Detail
          label="State"
          value={details?.state || "—"}
        />

        <Detail
          label="Division"
          value={details?.division || "—"}
        />

        <Detail
          label="Category"
          value={details?.category || "—"}
        />

        <Detail
          label="Latitude"
          value={details?.latitude || "—"}
        />

        <Detail
          label="Longitude"
          value={details?.longitude || "—"}
        />
      </div>
    </div>
  );
};

const Detail = ({ label, value }) => (
  <div>
    <p className="text-[9px] text-slate-400">
      {label}
    </p>

    <p className="mt-1 text-[9px] font-bold text-[#17324d]">
      {value}
    </p>
  </div>
);

export default StationDetails;