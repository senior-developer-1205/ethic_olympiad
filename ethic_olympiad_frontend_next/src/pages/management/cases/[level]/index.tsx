import { Case } from "@/components/Case";
import { axiosClient } from "@/config/axios";
import { TEXT_CASE, VIDEO_CASE } from "@/constants";
import { useContent } from "@/context/ContentContext";
import {  CaseType } from "@/types";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

const TemplatePage: React.FC = () => {
  const {showSpinner} = useContent();
  const router = useRouter()
  const level = router.query.level as string

  const [videoCases, setVideoCases] = React.useState<CaseType[]>([]);
  const [textCases, setTextCases] = React.useState<CaseType[]>([]);

 
  const handleCreateCase = async (caseType: string) => {
    try {
      showSpinner(true)
      const data = {
        level: level,
        caseType: caseType,
        name: 'New Case',
      }
      await axiosClient.post('/case', data)
      fetchData()
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
      
    }
  };

  const handleUpdateCase = async (updateCase: CaseType) => {
    try {
      showSpinner(true)
      const data = {
        name: updateCase.name,
        question: updateCase.question,
        videoUrl: updateCase.videoUrl,
        caseBody: updateCase.caseBody,
        level: updateCase.Level?.name,
        caseType: updateCase.CaseType?.name,
      };
      await axiosClient.patch(`/case/${updateCase.id}`, data);
      fetchData()
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  }

  const handleDeleteCase = async (id: string | undefined) => {
    try {
      showSpinner(true)
      await axiosClient.delete(`/case/${id}`)
      fetchData()
      showSpinner(false)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  }



  const fetchData = async () => {
    try {
      const response = await axiosClient.get(`/case?level=${level}`)
      const videoCases = response.data.cases.filter((item: CaseType) => item.CaseType?.name === VIDEO_CASE)
      const textCases = response.data.cases.filter((item: CaseType) => item.CaseType?.name === TEXT_CASE)
      
      setVideoCases(videoCases)
      setTextCases(textCases)
    } catch (error) {
      alert("Something went wrong")
      console.log(error);
    }
  }

  useEffect(() => {
    if(level) fetchData()
  },[level])

  return (
    <div className="w-full h-auto p-4">
      <div className="flex flex-col gap-4">
        <h1 className="font-[400] text-center">{level} School Cases</h1>
        <div className="border border-black opacity-[0.25] w-full "></div>
        <div className="flex gap-4 py-4">
          <div className="w-full flex gap-8">
            <div className="w-1/2 flex flex-col gap-4">
              <div className="flex justify-between border-b-black border-b-2">
                <div className="text-[24px]">Video Cases</div>
                <button className="green" onClick={() => handleCreateCase(VIDEO_CASE)}>
                  New Case
                </button>
              </div>
              <div
                className="flex flex-col gap-4 overflow-y-auto pb-[64px]"
                style={{ height: "70vh" }}
              >
                {videoCases.map((videoCase, index) => (
                  <Case
                    caseItem={videoCase}
                    key={index}
                    onUpdateCase={handleUpdateCase}
                    onDeleteCase={handleDeleteCase}
                    isVideoCase
                  />
                ))}
              </div>
            </div>
            <div className="border border-black opacity-[0.25]"></div>
            <div className="w-1/2 flex flex-col gap-4">
              <div className="flex justify-between border-b-black border-b-2">
                <div className="text-[24px]">Text Cases</div>
                <button className="green" onClick={() => handleCreateCase(TEXT_CASE)}>
                  New Case
                </button>
              </div>
              <div
                className="flex flex-col gap-4 overflow-y-auto pb-[64px] scroll-custom"
                style={{ height: "70vh" }}
              >
                {textCases.map((textCase, index) => (
                  <Case
                    caseItem={textCase}
                    key={index}
                    onUpdateCase={handleUpdateCase}
                    onDeleteCase={handleDeleteCase}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePage;
