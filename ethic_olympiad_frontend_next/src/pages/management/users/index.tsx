import { InvitedUser } from "@/components/InvitedUser";
import { User } from "@/components/User";
import { axiosClient } from "@/config/axios";
import { useContent } from "@/context/ContentContext";
import { InvitationType, UserType } from "@/types";
import React, { useEffect } from "react";

const initInvitedUser = {
  name: "",
  email: "",
};
const Users: React.FC = () => {
  const {showSpinner} = useContent();
  const [listUsers, setListUsers] = React.useState<UserType[]>([]);
  const [listInvitations, setListInvitations] = React.useState<InvitationType[]>([]);
  const [openNewInvite, setOpenNewInvite] = React.useState<boolean>(false);
  const [invitedPerson, setInvitedPerson] = React.useState<InvitationType>(initInvitedUser);

  const onUpdateUser = async (user: UserType) => {
    try {
      const updatedTextCases = listUsers.map((item) =>
        item.id === user.id ? user : item
      );
      setListUsers(updatedTextCases);
      const data = {
        role: user.Role?.name,
        hasJuniorCase: user.CasePermission?.hasJuniorCase,
        hasMiddleCase: user.CasePermission?.hasMiddleCase,
        hasSeniorCase: user.CasePermission?.hasSeniorCase,
        hasTertiaryCase: user.CasePermission?.hasTertiaryCase,
      }
      await axiosClient.patch(`/user/${user.id}`, data);

    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  };

  const onDeleteUser = async (id: string) => {
    if (id) {
      try {
        showSpinner(true)
        await axiosClient.delete(`/user/${id}`);
        const updatedCases = listUsers.filter((user) => user.id !== id);
        setListUsers(updatedCases);
        showSpinner(false)

      } catch (error) {
        console.log(error);
      alert("Something went wrong")
    }
    }
  };

  const fetchUserData = async () => {
    try {
      const response = await axiosClient.get(`/user`);
      setListUsers(response.data.users)
    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  }

  const onAddInvitation = async () => {
    try {
      showSpinner(true)
      const data = {
        name: invitedPerson.name,
        email: invitedPerson.email,
      }
      const response = await axiosClient.post(`/invitation`, data);
      const newInvitation = response.data.invitation;
      setListInvitations((pre) => [...pre, newInvitation]);
      setOpenNewInvite(!openNewInvite);
      setInvitedPerson(initInvitedUser);
      showSpinner(false)
    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  }

  const onDeleteInvitation = async (id: string) => {
    if (id) {
      try {
        showSpinner(true)
        await axiosClient.delete(`/invitation/${id}`);
        const updatedCases = listInvitations.filter((invitation) => invitation.id !== id);
        setListInvitations(updatedCases);
        showSpinner(false)
      } catch (error) {
        console.log(error);
      alert("Something went wrong")
    }
    }
  };

  const fetchInvitationData = async () => {
    try {
      const response = await axiosClient.get(`/invitation`);
      setListInvitations(response.data.invitations)

    } catch (error) {
      console.log(error);
      alert("Something went wrong")
    }
  }

  useEffect(() => {
    fetchUserData();
    fetchInvitationData()
  }, [])
  return (
    <div className="w-full h-auto p-4">
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 py-4">
          <div className="w-full flex gap-8" style={{ height: "80vh" }}>
            <div className="w-7/12 flex flex-col gap-4">
              <p className="text-[1.5rem]">All Users:</p>
              <div className="flex flex-col gap-4 overflow-y-auto" >
                {listUsers.map((user) => (
                  <User
                    user={user}
                    key={user.id}
                    onUpdateUser={onUpdateUser}
                    onDeleteUser={onDeleteUser}
                  />
                ))}
              </div>
            </div>
            <div className="border border-black opacity-[0.25]"></div>
            <div className="w-5/12 flex flex-col gap-4">
              <div className="border-b-black border-b-2">
                <div className="flex justify-between mb-4">
                  <div className="text-[24px]">Invites</div>
                  {openNewInvite ? (
                    <div>
                      <button
                        className="orange text-[16px] mr-4 "
                        onClick={() => setOpenNewInvite(!openNewInvite)}
                      >
                        Cancel
                      </button>
                      <button
                        className="green text-[16px] "
                        onClick={onAddInvitation}
                      >
                        Confirm
                      </button>
                    </div>
                  ) : (
                    <button
                      className="green"
                      onClick={() => setOpenNewInvite(!openNewInvite)}
                    >
                      New Invite
                    </button>
                  )}
                </div>
                {openNewInvite && (
                  <div className="flex gap-4 pb-4">
                    <input
                      className="w-1/2 bg-transparent outline-none border-b-2 border-transparent focus:border-black flex-1"
                      value={invitedPerson?.name}
                      onChange={(e) =>
                        setInvitedPerson({
                          ...invitedPerson,
                          name: e.target.value,
                        })
                      }
                      placeholder="Name"
                    />
                    <input
                      className="w-1/2 bg-transparent outline-none border-b-2 border-transparent focus:border-black flex-1"
                      value={invitedPerson?.email}
                      onChange={(e) =>
                        setInvitedPerson({
                          ...invitedPerson,
                          email: e.target.value,
                        })
                      }
                      placeholder="Email"
                    />
                  </div>
                )}
              </div>
              <div
                className="flex flex-col gap-4 overflow-y-auto pb-[64px]"
              >
                {listInvitations.map((invitation, index) => (
                  <InvitedUser
                    data={invitation}
                    key={index}
                    onDeleteInvitation={onDeleteInvitation}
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

export default Users;
