import { Heat } from "@/components/Heat";
import { axiosClient } from "@/config/axios";
import { useContent } from "@/context/ContentContext";
import { EventType, HeatType, RoundType, TemplateType } from "@/types";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

const TemplatePage: React.FC = () => {
  const {showSpinner} = useContent();
  const router = useRouter();
  const { id } = router.query;
  const searchParams = useSearchParams();
  const [action, setAction] = React.useState<string | null>(searchParams.get("action"));

  const [template, setTemplate] = React.useState<TemplateType | undefined>(
    undefined
  );
  const [heats, setHeats] = React.useState<HeatType[]>([]);
  const [events, setEvents] = React.useState<EventType[]>([]);
  const [cases, setCases] = React.useState<HeatType[] | undefined>(undefined);
  const [isEditingTemplate, setIsEditingTemplate] =
    React.useState<boolean>(false);
  const [isAddingNewEvent, setIsAddingNewEvent] =
    React.useState<boolean>(false);

  const onUpdateHeat = (index: number, rounds: RoundType[]) => {
    const updatedHeats = [...heats];
    updatedHeats[index].Rounds = rounds;
    setHeats(updatedHeats);
  };

  const onDeleteHeat = (index: number) => {
    const updatedHeats = heats.filter((heat, i) => i !== index);
    setHeats(updatedHeats);
  };

  const onAddHeat = () => {
    const newHeat: HeatType = {
      heatNumber: heats.length + 1,
      Rounds: [
        {
          roundNumber: 1,
          caseId: "",
        },
        {
          roundNumber: 2,
          caseId: "",
        },
      ],
    };
    setHeats((pre) => [...pre, newHeat]);
  };

  const handleNavigateToEventPage = (eventId: string) => {
    router.push(`/management/events/${id}/${eventId}`);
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
      router.push(`/management/events/${id}/${eventId}?action=edit`);
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  };

  const handleUpdateTemplate = async () => {
    try {
      showSpinner(true)
      const data = {
        name: template?.name,
        firstDiscussionTime: template?.firstDiscussionTime,
        presentationTime: template?.presentationTime,
        secondDiscussionTime: template?.secondDiscussionTime,
        commentaryTime: template?.commentaryTime,
        thirdDiscussionTime: template?.thirdDiscussionTime,
        responseTime: template?.responseTime,
        judgeQATime: template?.judgeQATime,
        heats: heats,
      };
      await axiosClient.patch(`/template/${id}`, data);
      fetchData();
      setIsEditingTemplate(false);
      if (typeof window !== 'undefined') {
        const urlWithoutAction = window.location.href.replace(/[?&]action=edit/, ''); // Xóa tham số 'action=edit' từ URL
        window.history.replaceState({}, document.title, urlWithoutAction);
      }
      showSpinner(false)
    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  };

  const handleDeleteTemplate = async () => {
    try {
      await axiosClient.delete(`/template/${id}`);
      router.push(`/management/events`);
    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  };

  const fetchData = async () => {
    try {
      const response = await axiosClient.get(`/template/${id}`);
      setTemplate(response.data.template);
      const _events = response.data.template.Events;
      _events.sort((a: EventType, b: EventType) => {
        if (a.createdAt && b.createdAt) {
          const dateA = new Date(a.createdAt);
          const dateB = new Date(b.createdAt);
          return dateA.getTime() - dateB.getTime();
        }
      });
      setEvents(_events);

      const _heats = response.data.template.Heat;
      _heats.sort((a: HeatType, b: HeatType) => a.heatNumber - b.heatNumber);
      setHeats(_heats);

      const res = await axiosClient.get(
        `/case?level=${response.data.template.Level.name}`
      );
      setCases(res.data.cases);
    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  };

  useEffect(() => {
    if (id) fetchData();
  }, [id]);



  useEffect(() => {
    if (action === "edit") {
      setIsEditingTemplate(true);
    }
  }, [action]);

  useEffect(() => {
    setAction(searchParams.get("action"))
  }, [searchParams])
  return (
    template && (
      <div className="w-full h-auto p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className={isEditingTemplate ? "w-1/2" : "w-fit"}>
              {isEditingTemplate ? (
                <input
                  className="w-full text-[32px] bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                  value={template.name}
                  onChange={(e) =>
                    setTemplate({ ...template, name: e.target.value })
                  }
                  autoFocus
                />
              ) : (
                <h1 className="font-[400]">{template.name}</h1>
              )}
            </div>
            <div> {template.Level.name} School Template </div>

            {!isEditingTemplate ? (
              <div className="flex gap-4">
                <button
                  className="blue"
                  onClick={() => setIsEditingTemplate(true)}
                >
                  Edit Template
                </button>
                <button className="red" onClick={handleDeleteTemplate}>
                  Delete Template
                </button>
              </div>
            ) : (
              <div className="flex gap-4">
                <button className="green" onClick={handleUpdateTemplate}>
                  Save Template
                </button>
                <button
                  className="orange"
                  onClick={() => setIsEditingTemplate(false)}
                >
                  Cancel Changes
                </button>
              </div>
            )}
          </div>
          <div className="border border-black opacity-[0.25] w-full "></div>
          <div className="flex gap-4 py-4">
            <div className="w-9/12 flex gap-4">
              <div className="w-1/2 flex flex-col gap-8">
                <div className="flex justify-between">
                  <div className="text-[24px]">Heats</div>
                  {isEditingTemplate && (
                    <button className="green" onClick={onAddHeat}>
                      Add Heat
                    </button>
                  )}
                </div>
                <div
                  className="flex flex-col gap-8 overflow-y-auto pb-[64px]"
                  style={{ height: "70vh" }}
                >
                  {heats.map((heat, index) => (
                    <Heat
                      index={index}
                      heat={heat}
                      key={index}
                      isEditingTemplate={isEditingTemplate}
                      onUpdateHeat={onUpdateHeat}
                      onDeleteHeat={onDeleteHeat}
                      caseOptions={cases}
                    />
                  ))}
                </div>
              </div>
              <div className="border border-black opacity-[0.25]"></div>
              <div className="w-1/2 flex flex-col gap-8">
                <div className="text-[24px]">Timers</div>
                <div className="flex flex-col gap-2 border-y border-black py-4">
                  <div className="flex justify-between">
                    <div>First Conference:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          value={template.firstDiscussionTime}
                          type="text"
                          onChange={(e) =>
                              setTemplate({
                                ...template,
                                firstDiscussionTime: parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                              })
                          }
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                        />
                      ) : (
                        template.firstDiscussionTime
                      )}{" "}
                      min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div>Presentation:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                          value={template.presentationTime}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              presentationTime:  parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                            })
                          }
                        />
                      ) : (
                        template.presentationTime
                      )}{" "}
                      min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div>Second Conference:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                          value={template.secondDiscussionTime}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              secondDiscussionTime:  parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                            })
                          }
                        />
                      ) : (
                        template.secondDiscussionTime
                      )}{" "}
                      min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div>Commentary:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                          value={template.commentaryTime}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              commentaryTime:  parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                            })
                          }
                        />
                      ) : (
                        template.commentaryTime
                      )}{" "}
                      min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div>Third Conference:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                          value={template.thirdDiscussionTime}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              thirdDiscussionTime:  parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                            })
                          }
                        />
                      ) : (
                        template.thirdDiscussionTime
                      )}{" "}
                      min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div>Response:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                          value={template.responseTime}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              responseTime:  parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                            })
                          }
                        />
                      ) : (
                        template.responseTime
                      )}{" "}
                      min
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <div>Judge&apos;s Questions:</div>
                    <span>
                      {isEditingTemplate ? (
                        <input
                          className="w-[30px] text-end bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                          value={template.judgeQATime}
                          onChange={(e) =>
                            setTemplate({
                              ...template,
                              judgeQATime:  parseInt(e.target.value) ? parseInt(e.target.value) : 0 ,
                            })
                          }
                        />
                      ) : (
                        template.judgeQATime
                      )}{" "}
                      min
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="border border-black opacity-[0.25]"></div>
            <div className="w-3/12 flex flex-col gap-4">
              <button
                className={`w-full py-[5px] text-[20px] font-[500] ${isAddingNewEvent ? "grey cursor-not-allowed" : "blue"
                  }`}
                disabled={isAddingNewEvent}
              >
                General Configuration
              </button>
              <button
                className={`w-full py-[5px] text-[20px] font-[500] ${isAddingNewEvent ? "grey cursor-not-allowed" : "green"
                  }`}
                disabled={isAddingNewEvent}
                onClick={handleAddNewEvent}
              >
                New Event
              </button>
              {events.map((event, index) => (
                <button
                  key={index}
                  className={`w-full py-[5px] text-[20px] font-[500] ${isAddingNewEvent ? "grey cursor-not-allowed" : "blue"
                    }`}
                  disabled={isAddingNewEvent}
                  onClick={() => handleNavigateToEventPage(event.id as string)}
                >
                  {event.name ? event.name : "Unnamed Event"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default TemplatePage;
