import { useState } from "react";

import Header from "./components/Header";
import PnrSearch from "./components/PnrSearch";
import PnrHero from "./components/PnrHero";
import JourneyOverview from "./components/JourneyOverview";
import PassengerStatus from "./components/PassengerStatus";
import PnrSummary from "./components/PnrSummary";
import FareDetails from "./components/FareDetails";
import TrainRatings from "./components/TrainRatings";
import StatusGuidance from "./components/StatusGuidance";
import CoachPosition from "./components/CoachPosition";
import TrainInformation from "./components/TrainInformation";
import AdditionalInformation from "./components/AdditionalInformation";
import ReservationDetails from "./components/ReservationDetails";
import StationDetails from "./components/StationDetails";
import Footer from "./components/Footer";

function App() {
  const [pnrData, setPnrData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResult = (data) => {
    console.log("PNR Result:", data);
    setPnrData(data);
  };

  const handleRefresh = () => {
    if (!pnrData?.Pnr) {
      return;
    }

    window.dispatchEvent(
      new CustomEvent("refresh-pnr")
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc]">
      <Header
        onRefresh={handleRefresh}
        loading={loading}
      />

      <main className="mx-auto max-w-[1160px] px-4 py-5 sm:px-6">
        <div className="space-y-4">

          {/* SEARCH */}
          <PnrSearch
            onResult={handleResult}
            setLoading={setLoading}
          />

          {/* RESULT */}
          {pnrData && (
            <>
              {/* PNR HERO */}
              <PnrHero data={pnrData} />

              {/* JOURNEY + SUMMARY */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.7fr_1fr]">
                <JourneyOverview
                  data={pnrData}
                />

                <PnrSummary
                  data={pnrData}
                />
              </div>

              {/* PASSENGER + FARE */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.7fr_1fr]">
                <PassengerStatus
                  data={pnrData}
                />

                <div className="space-y-4">
                  <FareDetails
                    data={pnrData}
                  />

                  <TrainRatings
                    data={pnrData}
                  />
                </div>
              </div>

              {/* STATUS */}
              <StatusGuidance
                data={pnrData}
              />

              {/* COACH */}
              <CoachPosition
                data={pnrData}
              />

              {/* TRAIN INFORMATION */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <TrainInformation
                  data={pnrData}
                />

                <AdditionalInformation
                  data={pnrData}
                />

                <ReservationDetails
                  data={pnrData}
                />
              </div>

              {/* STATIONS */}
              <StationDetails
                data={pnrData}
              />
            </>
          )}
        </div>
      </main>

      <Footer data={pnrData} />
    </div>
  );
}

export default App;