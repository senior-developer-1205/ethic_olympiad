import { useContent } from "@/context/ContentContext";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import iconBulbLight from "../public/images/icon-bulb-light.svg";
import iconBulbDark from "../public/images/icon-bulb-dark.svg";
import Image from "next/image";
import { EventType } from "@/types";
import { axiosClient } from "@/config/axios";

const Home: React.FC = () => {
  const router = useRouter();
  const { isDark, toggleDarkMode } = useContent();
  const [eventName, setEventName] = React.useState<string>("");
  const [listEvent, setListEvent] = React.useState<EventType[]>([]);
  const [listFilterEvent, setListFilterEvent] = React.useState<EventType[]>([]);

  const handleNavigateToEventPage = ( eventId: string) => {
    router.push(`/event/${eventId}/login`);
  };

  useEffect(() => {
    const newEvents = listEvent.filter((event) =>
      event.name && event.name.toLowerCase().includes(eventName.toLowerCase())
    );
    setListFilterEvent(newEvents);
  }, [eventName, listEvent]);

  const fetchEventData = async () => {
    try {
      const response = await axiosClient.get(`/event/all`);
      setListEvent(response.data.events);
    } catch (error) {
      alert("Error to load event");
      console.log(error);
    }
  }

  useEffect(() => {
    fetchEventData()
  },[])

  return (
    <div className="relative w-full h-full flex gap-[32px] mx-[32px] m-4 items-center my-auto overflow-hidden">
      <div className="absolute top-[16px] right-0">
        {!isDark ? (
          <Image
            src={iconBulbDark}
            width={24}
            height={24}
            alt={""}
            onClick={toggleDarkMode}
          />
        ) : (
          <Image
            src={iconBulbLight}
            width={24}
            height={24}
            alt={""}
            onClick={toggleDarkMode}
          />
        )}
      </div>
      <div className="w-7/12 flex justify-center p-[2rem]">
        <h1 className="text-[10vw] font-normal leading-tight">
          Ethics Olympiad Events
        </h1>
      </div>
      <div className="w-4/12 flex flex-col gap-[32px] max-h-[500px]">
        <div className="flex items-center">
          <h1 className="font-[2rem] mr-4">Search: </h1>
          <input
            className=" bg-transparent outline-none border-b-2 border-transparent focus:border-black flex-1 text-2xl"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            placeholder="Enter Event Name"
          />
        </div>
        <div className="flex items-center w-full">
          <ul
            className="w-full flex flex-col gap-8 overflow-y-auto scroll-custom "
            style={{ height: "60vh" }}
          >
            {listFilterEvent.length > 0  && listFilterEvent.map((item) => (
              <li
                key={item.id}
                className=" w-full border-4 border-green p-4 rounded hover:bg-green text-xl hover:cursor-pointer"
                onClick={() => handleNavigateToEventPage(item.id as string)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
