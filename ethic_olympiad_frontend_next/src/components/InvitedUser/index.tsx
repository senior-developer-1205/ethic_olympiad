import { InvitationType } from "@/types";

type InvitedUserProps = {
  data: InvitationType;
  key: number;
  onDeleteInvitation: (id: string) => void;
};

export const InvitedUser = (props: InvitedUserProps) => {
  const { data, key, onDeleteInvitation } = props;

  return (
    <div
      className="grey w-full flex gap-4 p-[1rem] rounded-[0.25rem] hover:bg-[#706c5766]"
      key={key}
    >
      <div className="w-full flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-[1.25rem] font-normal">{data.name}</h2>
          <p className="text-[1rem] opacity-80 font-normal">{data.email}</p>
          <button
            className="red text-[0.8rem]"
            onClick={() => onDeleteInvitation(data.id || "")}
          >
            Delete
          </button>
        </div>
        <div className="text-[1rem]">Invite URL: {data?.inviteUrl}</div>
      </div>
    </div>
  );
};
