import { Heat } from "@/components/Heat";
import { axiosClient } from "@/config/axios";
import { useContent } from "@/context/ContentContext";
import {
  EventType,
  HeatType,
  ScoreType,
  TeamType,
  TemplateType,
} from "@/types";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Router, useRouter } from "next/router";
import React, { useEffect, useRef } from "react";

const TEAM_MODE = "Team";
const INDIVIDUAL_MODE = "Individual";

const EventPage: React.FC = () => {
  const {showSpinner} = useContent();
  const router = useRouter();
  const { id, event_id } = router.query;
  const searchParams = useSearchParams();
  const action = searchParams.get("action");

  const [template, setTemplate] = React.useState<TemplateType | undefined>(
    undefined
  );
  const [teams, setTeams] = React.useState<TeamType[]>([]);
  const [events, setEvents] = React.useState<EventType[]>([]);
  const [event, setEvent] = React.useState<EventType>();
  const [heats, setHeats] = React.useState<HeatType[]>([]);
  const [scoreMode, setScoreMode] = React.useState<string>(TEAM_MODE);
  const [isEditingEvent, setIsEditingEvent] = React.useState<boolean>(false);
  const [results, setResults] = React.useState<any[]>([]);

  const handleNavigateToEventPage = (eventId: string) => {
    router.push(`/management/events/${id}/${eventId}`);
  };

  const handleNavigateToEventsPage = () => {
    router.push(`/management/events/${id}`);
  };

  const handleAddNewTeam = () => {
    const newTeam: TeamType = {
      name: "",
    };
    setTeams([...teams, newTeam]);
  };

  const handleRemoveTeam = (index: number) => {
    const newTeams = [...teams];
    newTeams.splice(index, 1);
    setTeams(newTeams);
  };

  const handleUpdateEvent = async () => {
    try {
      showSpinner(true)
      const data = {
        name: event?.name,
        password: event?.password,
        teams: teams,
      };

      await axiosClient.patch(`/event/${event_id}`, data);
      setIsEditingEvent(false);
      fetchData();
      fetchEventData();
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };

  const handleAddNewEvent = async () => {
    try {
      showSpinner(true)
      const data = {
        name: "",
        password: "",
        templateId: id,
      };
      const response = await axiosClient.post(`/event`, data);
      const eventId = response.data.event.id;
      fetchData();
      fetchEventData();
      router.push(`/management/events/${id}/${eventId}?action=edit`);
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };

  const handleDeleteEvent = async () => {
    try {
      showSpinner(true)
      await axiosClient.delete(`/event/${event_id}`);
      router.push(`/management/events/${id}`);
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };
  const handleRefresh = async () => {
    fetchData();
    fetchEventData();
  };

  const handleExport = async () => {
    try {
      const response = await axiosClient.get(`/event/${event_id}/export`);
      const fileName = event?.name?.split(" ").join("_") + ".csv";
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();

    } catch (error) {
      alert("Something went wrong")
      console.log(error);


    }
  }

  const fetchData = async () => {
    try {
      const response = await axiosClient.get(`/template/${id}`);
      setTemplate(response.data.template);
      setEvents(response.data.template.Events);

      const _heats = response.data.template.Heat;
      _heats.sort((a: HeatType, b: HeatType) => a.heatNumber - b.heatNumber);
      setHeats(_heats);
    } catch (error) {
      alert("Error to load template data");
      router.push(`/management/events`);
      console.log(error);
    }
  };

  const fetchEventData = async () => {
    try {
      const response = await axiosClient.get(`/event/${event_id}`);
      setEvent(response.data.event);
      const _teams = response.data.event.Teams.filter((team: TeamType) => !team.deletedAt);
      setTeams(_teams);
    } catch (error) {
      console.log(error);
      alert("Error to load event data");
      router.push(`/management/events/${id}`);
    }
  };

  useEffect(() => {
    if (event) {
      if (scoreMode === TEAM_MODE) {
        const _results: any[] = [];
        event.Results?.forEach((result: any) => {
          result.Scores.forEach((score: any) => {
            const index = _results.findIndex((item: any) => item.teamName === score.Team?.name);
            if (index === -1) {
              _results.push({
                teamName: score.Team?.name,
                grandTotal: score.total,
                honorable: score.honorable,
                heats: [{
                  heatNumber: result.Heat.heatNumber,
                  total: score.total
                }]
              })
            } else {
              if (score.honorable) _results[index].honorable = true;
              _results[index].grandTotal += score.total;
              _results[index].heats.push({
                heatNumber: result.Heat.heatNumber,
                total: score.total
              })
            }
          })
        });        
        setResults(_results);
      } else if (event.Results) {
        const _event = [...event.Results]
        _event.sort((a: any, b: any) => a.Heat.heatNumber - b.Heat.heatNumber);
        setResults(_event)
      }
    }
  }, [event, scoreMode]);


  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  useEffect(() => {
    if (event_id) fetchEventData();
  }, [event_id]);

  useEffect(() => {
    if (action === "edit") {
      setIsEditingEvent(true);
    }
  }, [action]);

  return (
    template && (
      <div className="w-full h-auto p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h1 className="font-[400]">{template.name}</h1>
            <div> {template.Level.name} School Template </div>
          </div>
          <div className="border border-black opacity-[0.25] w-full "></div>
          <div className="flex gap-4 py-4">
            <div className="w-9/12 flex flex-col gap-8 ju">
              <div className="flex gap-4 justify-between">
                <div className="w-8/12 flex flex-col gap-4">
                  <div className="w-full flex gap-4 text-[28px]">
                    <div className="w-2/12 font-[400]">Name:</div>
                    {!isEditingEvent ? (
                      <div className="w-full font-[400]">{event?.name}</div>
                    ) : (
                      <input
                        className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                        value={event?.name}
                        onChange={(e) =>
                          setEvent({ ...event, name: e.target.value})
                        }
                        placeholder="Name this event"
                        autoFocus
                      />
                    )}
                  </div>
                  <div className="w-full flex gap-4 text-[16px]">
                    <div className="w-2/12 font-[400]">Password:</div>
                    {!isEditingEvent ? (
                      <div className="w-full font-[400]">{event?.password}</div>
                    ) : (
                      <input
                        className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                        value={event?.password}
                        placeholder="Enter password"
                        onChange={(e) =>
                          setEvent({ ...event, password: e.target.value })
                        }
                      />
                    )}
                  </div>
                </div>
                {!isEditingEvent ? (
                  <div className="flex gap-4">
                    <button
                      className="blue"
                      onClick={() => setIsEditingEvent(true)}
                    >
                      Edit Event
                    </button>
                    <button className="red" onClick={handleDeleteEvent}>
                      Delete Event
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <button className="green" onClick={handleUpdateEvent}>
                      Save Event
                    </button>
                    <button
                      className="orange"
                      onClick={() => setIsEditingEvent(false)}
                    >
                      Cancel Changes
                    </button>
                  </div>
                )}
              </div>
              <div className="flex gap-8">
                <div className="w-1/2 flex flex-col gap-8">
                  <div className="flex justify-between">
                    <div className="text-[24px]">Teams</div>
                    {isEditingEvent && (
                      <button className="green" onClick={handleAddNewTeam}>
                        Add Team
                      </button>
                    )}
                  </div>
                  <div
                    className={` overflow-y-auto `}
                    style={{ height: "55.5vh" }}
                  >
                    <div
                      className={`flex flex-col gap-4 py-4  border-black ${teams.length ? "border-y" : ""
                        }`}
                    >
                      {teams.map((team, index) => (
                        <div key={index} className="flex justify-between gap-2">
                          {!isEditingEvent ? (
                            <div className="">{team.name}</div>
                          ) : (
                            <>
                              <input
                                className="w-full bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                                placeholder="New Team"
                                value={team.name}
                                onChange={(e) => {
                                  const newTeams = [...teams];
                                  newTeams[index].name = e.target.value;
                                  setTeams(newTeams);
                                }}
                              />
                              <button
                                className="red text-[12px]"
                                onClick={() => handleRemoveTeam(index)}
                              >
                                Remove
                              </button>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="border border-black opacity-[0.25]"></div>
                <div className="w-1/2 flex flex-col gap-4 items-center">
                  {event?.hasStarted &&
                    event.expirationTime &&
                    new Date(event.expirationTime) > new Date() ? (
                    <div className="w-full flex flex-col gap-8">
                      <div className="flex justify-between">
                        <div className="text-[24px]">Scores</div>
                        <div className="flex gap-4">
                          <select
                            className="blue h-fit py-1 px-2 m-0 font-[500] rounded"
                            value={scoreMode}
                            onChange={(e) => setScoreMode(e.target.value)}
                          >
                            <option value={TEAM_MODE}>{TEAM_MODE}</option>
                            <option value={INDIVIDUAL_MODE}>
                              {INDIVIDUAL_MODE}
                            </option>
                          </select>

                          <button className="green" onClick={handleRefresh}>
                            Refresh
                          </button>
                          <button className="blue" onClick={handleExport}>
                            Export As Spreadsheet
                          </button>
                        </div>
                      </div>
                      <div className="max-h-[50vh] overflow-auto">

                        {scoreMode === INDIVIDUAL_MODE
                          ?
                          <div className="flex flex-col gap-4">
                            {
                              results.map(
                                (result, index) =>
                                  result.winner && (
                                    <div key={index} className="w-full flex flex-col p-4 gap-4 grey rounded">
                                      <div className="flex justify-between">
                                        <div>Judge: {result.judgeName}</div>
                                        <div>
                                          Heat Number: {result.Heat.heatNumber}
                                        </div>
                                      </div>
                                      {result.Scores && result.Scores.length > 0 && result.Scores.map((score: any, index: any) => (
                                        <div key={index} className="flex justify-between">
                                          <div>
                                            {score.name}:{" "}
                                            {teams &&
                                              teams.find(
                                                (team) =>
                                                  team.id === score.teamId
                                              )?.name}
                                          </div>
                                          <div>Total: {score.total}</div>
                                        </div>
                                      ))}
                                    </div>
                                  )
                              )
                            }
                          </div>
                          :
                          <div className="grid flex-col gap-4">
                            {
                              results.map((result: any, index: number) => (
                                <div key={index} className="w-full flex items-center justify-between p-4 gap-4 rounded grey">
                                  <div>
                                    {result.teamName} {result.honorable && <b>H</b>}
                                  </div>
                                  <div className="flex gap-8 justify-end">
                                    {
                                      result.heats && result.heats.sort((a: any, b: any) => a.heatNumber - b.heatNumber).map((heat: any, index: any) => (
                                        <div key={index} className="flex flex-col gap-4">
                                          <div>Heat{heat.heatNumber}</div>
                                          <div className="text-center">{heat.total}</div>
                                        </div>
                                      ))
                                    }
                                    <div className="flex flex-col gap-4">
                                      <div>Grand Total</div>
                                      <div className="text-center">{result.grandTotal}</div>
                                    </div>
                                  </div>
                                </div>
                              ))}

                          </div>
                        }
                      </div>
                    </div>
                  ) : (
                    <div className="w-full">
                      This Event isn&apos;t active, so there are no scores yet! Click
                      on the button below to navtigate to the Event App, and
                      Activate this Event.
                    </div>
                  )}

                  <Link href={`/event/${event_id}`} target="_blank">
                    <button className="px-4 py-3 green text-[20px] font-[500]">
                      Go To Admin Page
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="border border-black opacity-[0.25]"></div>
            <div className="w-3/12 flex flex-col gap-4">
              <button
                className={`w-full py-[5px] text-[20px] font-[500] ${isEditingEvent ? "grey cursor-not-allowed" : "blue"
                  }`}
                disabled={isEditingEvent}
                onClick={handleNavigateToEventsPage}
              >
                General Configuration
              </button>
              <button
                className={`w-full py-[5px] text-[20px] font-[500] ${isEditingEvent ? "grey cursor-not-allowed" : "green"
                  }`}
                disabled={isEditingEvent}
                onClick={handleAddNewEvent}
              >
                New Event
              </button>
              {events.map((event, index) => (
                <button
                  key={index}
                  className={`w-full py-[5px] text-[20px] font-[500] ${isEditingEvent && event.id !== event_id
                    ? "grey cursor-not-allowed"
                    : event.id !== event_id
                      ? "blue"
                      : "blue dark"
                    }`}
                  disabled={isEditingEvent}
                  onClick={() => handleNavigateToEventPage(event.id as string)}
                >
                  {event.name ? event.name : "Unnamed Event"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div >
    )
  );
};

export default EventPage;
