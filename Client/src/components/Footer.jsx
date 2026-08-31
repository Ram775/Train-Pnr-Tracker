const Footer = ({ data }) => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-2 px-4 py-3 text-[9px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          PNR status is subject to updates from railway
          authorities.
        </p>

        <p>
          Journey: {data?.From || "—"} →{" "}
          {data?.To || "—"} · {data?.Doj || "—"}
        </p>
      </div>
    </footer>
  );
};

export default Footer;