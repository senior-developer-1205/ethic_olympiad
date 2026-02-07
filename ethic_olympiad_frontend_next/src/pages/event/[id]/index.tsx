/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import logoHero from "../../../public/images/hero.b7c784c0.png";
import { useRouter } from "next/router";
import { axiosClientJudge } from "@/config/axios";
import { EventType, HeatType } from "@/types";
import { useAppSelector } from "@/redux/store";
import { selectIsLoadingJudge, selectJudgeUser } from "@/redux/slices/judgeAuthSlice";
const TemplatePage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const judgeUser = useAppSelector(selectJudgeUser);
  const isLoadingJudge = useAppSelector(selectIsLoadingJudge);

  const [event, setEvent] = React.useState<EventType>();
  const [heats, setHeats] = React.useState<HeatType[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const handleStartEvent = async () => {
    try {
      const data = {
        hasStarted: true,
      }
      const response = await axiosClientJudge.patch(`/event/${id}`, data);
      setEvent(response.data.event);
      router.push(`${router.asPath}/admin`);
    } catch (error) {
      alert("Error to start event");
      console.log(error);
    }
  };

  const handleGoToHeat = (heatNumber: number | undefined) => {
    router.push(`/event/${id}/heat${heatNumber}`);
  };

  const fetchEventData = async () => {
    try {
      const response = await axiosClientJudge.get(`/event/${id}`);
      setEvent(response.data.event);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      alert("Error to load event");
      console.log(error);
    }
  };
  const fetchHeatsData = async () => {
    try {
      const response = await axiosClientJudge.get(`/heat/event/${id}`);
      setHeats(response.data.heats);
    } catch (error) {
      alert("Error to load heats");
      console.log(error);
    }
  };
  useEffect(() => {
    if (id) {
      fetchEventData();
      fetchHeatsData();
    }
  }, [id]);
  

  return (
    !isLoading && !isLoadingJudge && <div className="w-full h-auto p-4">
      <img
        alt="logo"
        src={logoHero.src}
        className="absolute top-0 left-0 h-full w-full bg-contain bg-center bg-no-repeat opacity-5 z-[-1]"
      />
      <div className="h-full flex flex-col gap-10 justify-center items-center z-20">
        <h1 className="text-[4rem] font-normal text-center">{event?.name}</h1>
        {!event?.hasStarted || event?.expirationTime && new Date(event?.expirationTime) < new Date() ? (
          !judgeUser ? (
            <p className="text-[32px] text-center">
              Sorry, this event hasn&apos;t begun yet. If you can, please ask the
              event administrator to start it.{" "}
            </p>
          ) : (
            <button
              className="green text-3xl font-normal px-8 py-2"
              onClick={handleStartEvent}
            >
              Start Event
            </button>
          )
        ) : (
          <div className="flex gap-4">
            {heats.map((item) => (
              <button
                key={item.id}
                className="blue text-3xl font-normal px-8 py-2"
                onClick={() => handleGoToHeat(item.heatNumber)}
              >
                Heat {item.heatNumber }
              </button>
            ))}
            <button
              className="orange text-3xl font-normal px-8 py-2"
              onClick={() => router.push(`${id}/scores`)}
            >
              Scores
            </button>
            {judgeUser && (
              <button
                className="btn green text-3xl font-normal px-8 py-2"
                onClick={handleStartEvent}
              >
                Go to Admin Page
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplatePage;
