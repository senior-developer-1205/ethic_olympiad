import { RatingSection } from "@/components/RatingSection";
import SliderSection from "@/components/SliderSection";
import { Switch } from "@/components/Switch";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import {
  claritySection,
  commentary,
  commentaryResponse,
  initScoreTeams,
  respectful,
} from "@/data";

import Dialog from "@/components/Dialog";
import { EventType, HeatType } from "@/types";
import { axiosClientJudge } from "@/config/axios";
import { getCookie } from "cookies-next";
import { useAppSelector } from "@/redux/store";
import { selectJudgeUser } from "@/redux/slices/judgeAuthSlice";
const ScoreHeat: React.FC = () => {
  const router = useRouter();
  const { id, heat } = router.query;
  const heatNumber = parseInt((heat as string)?.replace(/\D/g, ""), 10);

  const judgeUser = useAppSelector(selectJudgeUser)
  const [event, setEvent] = React.useState<EventType>();
  const [heats, setHeats] = React.useState<HeatType[]>([]);
  const [scoringHeat, setScoringHeat] = React.useState<HeatType>();
  const [score, setScore] = React.useState(initScoreTeams);
  const [totalScore, setTotalScore] = React.useState({ teamA: 0, teamB: 0 });
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const calculateTotalScore = (teamAScores: any): number => {
    let totalScore = 0;
    for (const key in teamAScores) {
      if (!["teamId", "honorable"].includes(key)) {
        totalScore += teamAScores[key];
      }
    }
    return totalScore;
  };

  const isTeamScoresFull = (team: any): boolean => {
    for (const key in team) {
      if (team[key] === 0 || team[key] === "") {
        return false;
      }
    }
    return true;
  };

  const handleSubmitScore = async () => {
    try {
      const teamA = {
        ...score.teamA,
        name: "Team A",
        heatId: scoringHeat?.id,
        total: totalScore.teamA,
      };
      const teamB = {
        ...score.teamB,
        name: "Team B",
        heatId: scoringHeat?.id,
        total: totalScore.teamB,
      };

      const judgeName = getCookie("judgeName") ? getCookie("judgeName") : judgeUser?.name;
      const data = {
        teamA,
        teamB,
        judgeName: judgeName,
      };
      await axiosClientJudge.post(`/heat/score?eventId=${event?.id}&heatId=${scoringHeat?.id}`, data);
      setIsSubmitted(true);
    } catch (error) {
      alert("Error to submit score");
      console.log(error);
    }
  };

  const onBackToEvent = () => {
    router.push(`/event/${id}`);
  };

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
    setTotalScore({
      teamA: calculateTotalScore(score.teamA),
      teamB: calculateTotalScore(score.teamB),
    });
  }, [score]);

  useEffect(() => {
    setIsLoading(true)
    if (id) {
      fetchEventData();
    }
  }, [id]);
  useEffect(() => {
    if (id && (judgeUser || getCookie("judgeName"))) {
      fetchHeatsData();
    }
  }, [id, judgeUser]);



  return (
    !isLoading && (
      event?.hasStarted &&
        event.expirationTime &&
        new Date(event.expirationTime) > new Date() ? (
        <div className="w-full flex flex-col gap-8 p-4">
          <div className="grid overflow-hidden grid-rows-[auto_1fr] mb-5">
            <div className="flex gap-4 p-0 pt-0 pb-4 pl-4 h-[fit-content]">
              {heats.map((heat, index) =>
                heat.id === scoringHeat?.id ? (
                  <button
                    key={index}
                    className="blue font-normal text-2xl py-2 px-8"
                    onClick={() => navigatorToScoreHeat(heat.heatNumber)}
                  >
                    Heat {heat.heatNumber}
                  </button>
                ) : (
                  <button
                    key={index}
                    className={`font-normal text-2xl py-2 px-8 cursor-not-allowed ${heat.result && heat.result.winner ? "green" : "red"
                      }`}
                    disabled
                  >
                    Heat {heat.heatNumber}
                  </button>
                )
              )}
            </div>
            <div className="border border-black opacity-[0.25] w-full "></div>

            {scoringHeat?.heatNumber && scoringHeat?.heatNumber < heatNumber ? (
              <div className="text-[32px] text-center py-40">
                Can&apos;t score Heat {heatNumber} until you have scored Heat{" "}
                {scoringHeat?.heatNumber}
              </div>
            ) : scoringHeat?.heatNumber && scoringHeat?.heatNumber > heatNumber ? (
              <div className="text-[32px] text-center py-40">
                This heat has been scored
              </div>
            ) : (
              <div className="w-full overflow-y-auto scroll-custom">
                <div className="grid grid-cols-[1fr_auto_1fr] gap-4 py-8 px-4">
                  <div className="w-full flex flex-col gap-8 pr-4">
                    <div className="flex justify-between">
                      <div className="text-[1.5rem] w-1/2">Team A</div>
                      <select
                        className="blue w-1/2 px-2 py-1 rounded outline-none"
                        value={score.teamA.teamId}
                        onChange={(e) =>
                          setScore((score) => ({
                            ...score,
                            teamA: { ...score.teamA, teamId: e.target.value },
                          }))
                        }
                      >
                        <option value="">No Team Selected</option>
                        {event?.Teams?.length &&
                          event.Teams.map(
                            (team) =>
                              team.isActive && (
                                <option key={team.id} value={team.id}>{team.name}</option>
                              )
                          )}
                      </select>
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      {claritySection.map((item) => (
                        <RatingSection
                          title={item.title}
                          maxScore={item.maxScore}
                          content={item.subtitle}
                          guidelines={item.guidelines}
                          key={item.title}
                          score={
                            score.teamA[
                            item.id as keyof typeof score.teamA
                            ] as number
                          }
                          setScore={(newScore) =>
                            setScore({
                              ...score,
                              teamA: { ...score.teamA, [item.id]: newScore },
                            })
                          }
                        />
                      ))}
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      {commentaryResponse.map((item) => (
                        <SliderSection
                          title={item.title}
                          maxScore={item.maxScore}
                          content={item.subtitle}
                          guidelines={item.guidelines}
                          key={item.title}
                          score={
                            score.teamA[
                            item.id as keyof typeof score.teamA
                            ] as number
                          }
                          setScore={(newScore) =>
                            setScore({
                              ...score,
                              teamA: { ...score.teamA, [item.id]: newScore },
                            })
                          }
                        />
                      ))}
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      <SliderSection
                        title={commentary.title}
                        maxScore={commentary.maxScore}
                        content={commentary.subtitle}
                        guidelines={commentary.guidelines}
                        key={commentary.title}
                        score={
                          score.teamA[
                          commentary.id as keyof typeof score.teamA
                          ] as number
                        }
                        setScore={(newScore) =>
                          setScore({
                            ...score,
                            teamA: { ...score.teamA, [commentary.id]: newScore },
                          })
                        }
                      />
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      <RatingSection
                        title={respectful.title}
                        maxScore={respectful.maxScore}
                        content={respectful.subtitle}
                        guidelines={respectful.guidelines}
                        key={respectful.title}
                        score={
                          score.teamA[
                          respectful.id as keyof typeof score.teamA
                          ] as number
                        }
                        setScore={(newScore) =>
                          setScore({
                            ...score,
                            teamA: { ...score.teamA, [respectful.id]: newScore },
                          })
                        }
                      />
                    </div>
                    <div className="grey-flat gap-4 flex justify-between items-center rounded p-4">
                      <div className="text-xl">
                        Give this team an Honorable Mention?
                      </div>
                      <Switch
                        checked={score.teamA.honorable}
                        onChange={() =>
                          setScore({
                            ...score,
                            teamA: {
                              ...score.teamA,
                              honorable: !score.teamA.honorable,
                            },
                          })
                        }
                      />
                    </div>
                    <div className=" flex justify-end items-center">
                      <div className="text-3xl self-end py-4 rounded-lg">
                        Total Score: {totalScore.teamA}
                      </div>
                    </div>
                  </div>
                  <div className="border border-black opacity-[0.25] h-full"></div>
                  <div className="w-full flex flex-col gap-8 scroll-custom pl-4">
                    <div className="flex justify-between">
                      <div className="text-[1.5rem] w-1/2">Team B</div>
                      <select
                        className="blue w-1/2 px-2 py-1 rounded outline-none"
                        value={score.teamB.teamId}
                        onChange={(e) =>
                          setScore((score) => ({
                            ...score,
                            teamB: { ...score.teamB, teamId: e.target.value },
                          }))
                        }
                      >
                        <option value="">No Team Selected</option>
                        {event?.Teams?.length &&
                          event.Teams.map(
                            (team) =>
                              team.isActive && (
                                <option key={team.id} value={team.id}>{team.name}</option>
                              )
                          )}
                      </select>
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      <SliderSection
                        title={commentary.title}
                        maxScore={commentary.maxScore}
                        content={commentary.subtitle}
                        guidelines={commentary.guidelines}
                        key={commentary.title}
                        score={
                          score.teamB[
                          commentary.id as keyof typeof score.teamB
                          ] as number
                        }
                        setScore={(newScore) =>
                          setScore({
                            ...score,
                            teamB: { ...score.teamB, [commentary.id]: newScore },
                          })
                        }
                      />
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      {claritySection.map((item) => (
                        <RatingSection
                          title={item.title}
                          maxScore={item.maxScore}
                          content={item.subtitle}
                          guidelines={item.guidelines}
                          key={item.title}
                          score={
                            score.teamB[
                            item.id as keyof typeof score.teamB
                            ] as number
                          }
                          setScore={(newScore) =>
                            setScore({
                              ...score,
                              teamB: { ...score.teamB, [item.id]: newScore },
                            })
                          }
                        />
                      ))}
                    </div>
                    <div className="grid grey-flat p-4 gap-4 rounded">
                      {commentaryResponse.map((item) => (
                        <SliderSection
                          title={item.title}
                          maxScore={item.maxScore}
                          content={item.subtitle}
                          guidelines={item.guidelines}
                          key={item.title}
                          score={
                            score.teamB[
                            item.id as keyof typeof score.teamB
                            ] as number
                          }
                          setScore={(newScore) =>
                            setScore({
                              ...score,
                              teamB: { ...score.teamB, [item.id]: newScore },
                            })
                          }
                        />
                      ))}
                    </div>

                    <div className="grid grey-flat p-4 gap-4 rounded">
                      <RatingSection
                        title={respectful.title}
                        maxScore={respectful.maxScore}
                        content={respectful.subtitle}
                        guidelines={respectful.guidelines}
                        key={respectful.title}
                        score={
                          score.teamB[
                          respectful.id as keyof typeof score.teamB
                          ] as number
                        }
                        setScore={(newScore) =>
                          setScore({
                            ...score,
                            teamB: { ...score.teamB, [respectful.id]: newScore },
                          })
                        }
                      />
                    </div>
                    <div className="grey-flat gap-4 flex justify-between items-center rounded p-4">
                      <div className="text-xl">
                        Give this team an Honorable Mention?
                      </div>
                      <Switch
                        checked={score.teamB.honorable}
                        onChange={() =>
                          setScore({
                            ...score,
                            teamB: {
                              ...score.teamB,
                              honorable: !score.teamB.honorable,
                            },
                          })
                        }
                      />
                    </div>
                    <div className=" flex justify-end items-center">
                      <div className="text-3xl self-end py-4 rounded-lg">
                        Total Score: {totalScore.teamB}
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  className={` text-[2rem] w-full text-center font-normal mb-2 ${isTeamScoresFull(score.teamA) &&
                    isTeamScoresFull(score.teamB) &&
                    score.teamA.teamId !== score.teamB.teamId
                    ? "green"
                    : "red"
                    }`}
                  disabled={
                    !(
                      isTeamScoresFull(score.teamA) &&
                      isTeamScoresFull(score.teamB) &&
                      score.teamA.teamId !== score.teamB.teamId
                    )
                  }
                  onClick={handleSubmitScore}
                >
                  Submit Scores for Heat {scoringHeat?.heatNumber}
                </button>
              </div>
            )}

            {isSubmitted && (
              <Dialog
                title={`Scores for Heat ${scoringHeat?.heatNumber} submitted!`}
                onBackToEvent={onBackToEvent}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="w-full text-center py-40 text-[32px]">
          Event Inactive, please contact the organiser.
        </div>
      )
    )
  )
};

export default ScoreHeat;
