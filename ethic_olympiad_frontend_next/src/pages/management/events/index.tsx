import { axiosClient } from "@/config/axios";
import {
  LEVEL_JUNIOR,
  LEVEL_MIDDLE,
  LEVEL_SENIOR,
  LEVEL_TERTIARY,
} from "@/constants";
import { TemplateType } from "@/types";
import { useRouter } from "next/router";
import React, { use, useEffect } from "react";


const TemplatesPage: React.FC = () => {
  const router = useRouter()
  const [isCreatingNewTemplate, setIsCreatingNewTemplate] = React.useState<boolean>(false);
  const [name, setName] = React.useState<string>("");
  const [level, setLevel] = React.useState<string>("");
  const [templates, setTemplates] = React.useState<TemplateType[]>([]);

  const handleCreateTemplate = async () => {
    try {
      const data = {
        name,
        level
      }
      const response = await axiosClient.post('/template', data)
      const id = response.data.template.id
      router.push(`events/${id}?action=edit`)
    } catch (error) {
      console.log(error);
      alert('Create a new template failed')

    }
  }

  const handleNavigateToEventPage = (id: string) => {
    router.push(`events/${id}`)
  }

  const fetchData = async () => {
    try {
      const response = await axiosClient.get("/template")
      setTemplates(response.data.templates)
    } catch (error) {
      console.log(error);
      alert('Connection to Server Failed')
    }

  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="w-full h-auto p-4">
      <div className="h-full grid grid-autofit  place-items-center gap-4">
        {!isCreatingNewTemplate ? (
          <button className="green w-full max-w-[400px] h-[150px] text-[20px] font-[400]" onClick={() => setIsCreatingNewTemplate(true)}>
            New Template
          </button>
        ) : (
          <button className="bg-blue w-[400px] h-[150px] grid place-items-center px-[50px]">
            <div className="w-full flex gap-4">
              <p className="font-[400]">Title:</p>
              <input
                className="w-10/12 bg-transparent outline-none border-b-2 border-transparent focus:border-black"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>
            <select
              className="blue w-full px-2 py-1 rounded outline-none"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="">Select A Level</option>
              <option value={LEVEL_JUNIOR}>{LEVEL_JUNIOR}</option>
              <option value={LEVEL_MIDDLE}>{LEVEL_MIDDLE}</option>
              <option value={LEVEL_SENIOR}>{LEVEL_SENIOR}</option>
              <option value={LEVEL_TERTIARY}>{LEVEL_TERTIARY}</option>
            </select>
            {
              name && level && <button className="green mr-auto" onClick={handleCreateTemplate}>Create Template</button>
            }
          </button>
        )}

        {templates.map((template, index) => (
          <button
            key={index}
            className="blue w-full max-w-[400px] h-[150px] grid place-items-center"
            onClick={() => handleNavigateToEventPage(template.id)}
          >
            <p className="font-[500]">{template.name}</p>
            <span>{template.Level.name} Level</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplatesPage;
