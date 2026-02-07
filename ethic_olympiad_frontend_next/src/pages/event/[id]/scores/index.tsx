import { axiosClientJudge } from "@/config/axios";
import { selectJudgeUser } from "@/redux/slices/judgeAuthSlice";
import { useAppSelector } from "@/redux/store";
import { EventType, HeatType } from "@/types";
import { getCookie } from "cookies-next";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

const Scores: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const judgeUser = useAppSelector(selectJudgeUser)

  const [event, setEvent] = React.useState<EventType>();
  const [heats, setHeats] = React.useState<HeatType[]>([]);
  const [scoringHeat, setScoringHeat] = React.useState<HeatType>();
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const navigatorToScoreHeat = (heatNumber: number) => {
    router.push(`/event/${id}/scores/heat${heatNumber}`);
  };

  const fetchEventData = async () => {
    try {
      const response = await axiosClientJudge.get(`/event/${id}`);
      setEvent(response.data.event);
      setIsLoading(false)
    } catch (error) {
      alert("Error to load event");
      console.log(error);
    }
  };
  const fetchHeatsData = async () => {
    try {
      const judgeName = getCookie("judgeName") ? getCookie("judgeName") : judgeUser?.name;
      const response = await axiosClientJudge.get(`/heat/event/${id}?judgeName=${judgeName}`);
      const _heats = response.data.heats;
      const _scoringHeats = _heats.filter((heat: HeatType) => (!heat.result || !heat.result.winner));
      setScoringHeat(_scoringHeats[0]);
      setHeats(_heats);
    } catch (error) {
      alert("Error to load heats");
      console.log(error);
    }
  };
  useEffect(() => {
    if (id) {
      setIsLoading(true)
      fetchEventData();
    }
  }, [id]);
  useEffect(() => {
    if (id && (judgeUser || getCookie("judgeName"))) {
      fetchHeatsData();
    }
  }, [id, judgeUser]);
  console.log(heats);
  
  return (
    !isLoading && (
      event?.hasStarted &&
        event.expirationTime &&
        new Date(event.expirationTime) > new Date() ? (
        !!heats.length && (
          <div className="w-full flex flex-col gap-8 p-4">
            <div className="grid overflow-hidden grid-rows-[auto_1fr]">
              <div className="flex gap-4 p-0 pt-0 pb-4 pl-4 h-[fit-content]">
                {heats.map((heat) =>
                  heat.id === scoringHeat?.id ? (
                    <button
                      key={heat.id}
                      className="blue font-normal text-2xl py-2 px-8"
                      onClick={() => navigatorToScoreHeat(heat.heatNumber)}
                    >
                      Heat {heat.heatNumber}
                    </button>
                  ) : (
                    <button
                      key={heat.id}
                      className={`font-normal text-2xl py-2 px-8 cursor-not-allowed ${heat.result && heat.result.winner ? "green" : "red"
                        }`}
                      disabled
                    >
                      Heat {heat.heatNumber}
                    </button>
                  )
                )}
              </div>
              <div className="place-self-center text-[32px] p-[10vw]">
                {heats[heats.length - 1]?.result?.winner ? (
                  <div className="text-[32px]">
                    All Heats Scored! Thanks for participating :)
                  </div>
                ) : (
                  <div className="grid gap-4 opacity-50">
                    <div className="flex gap-4 items-center">
                      The <button className="blue">Blue Heat</button> is the one you
                      need to score.
                    </div>
                    <div className="flex gap-4 items-center">
                      <button className="green">Green Heat(s)</button> have already
                      been scored.
                    </div>
                    <div className="flex gap-4 items-center">
                      <button className="red">Red Heat(s)</button> can&apos;t be
                      scored until you finish the{" "}
                      <button className="blue">Blue</button> one.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      ) : (
        <div className="w-full text-center py-40 text-[32px]">
          Event Inactive, please contact the organiser.
        </div>
      )
    )
  )

};

export default Scores;
