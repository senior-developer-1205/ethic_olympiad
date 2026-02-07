// authSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { deleteCookie, getCookie, setCookie } from "cookies-next";
import { axiosClientJudge } from "@/config/axios";

interface AuthState {
  judgeUser: any | null;
  judgeToken: string | null;
  judgeName: string | null;
  error: string | null;
  isLoading: boolean | null;
  isAdmin: boolean;
}

const initialState: AuthState = {
  judgeUser: null,
  judgeToken: getCookie("judgeToken") || "",
  judgeName: "",
  error: "",
  isLoading: false,
  isAdmin: false,
};

export const judgeAdminLogin = createAsyncThunk(
  "auth/login",
  async (data: any, thunkAPI) => {
    try {
      const res = await axiosClientJudge.post(
        `/auth/login/event/admin/${data.eventId}`,
        data
      );
      setCookie("judgeToken", res.data.token);

      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const judgeLogin = createAsyncThunk(
  "auth/login/event",
  async (data: any, thunkAPI) => {
    try {
      const res = await axiosClientJudge.post(
        `/auth/login/event/${data.eventId}`,
        data
      );

      setCookie("judgeName", data.name);

      return data.name;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const judgeLogout = createAsyncThunk("auth/logout", () => {
  deleteCookie("judgeToken");
  deleteCookie("judgeName");
});

export const getJudgeAdminUser = createAsyncThunk(
  "auth/judgeUser",
  async (data: any, thunkAPI) => {
    try {
      const res = await axiosClientJudge.get(
        `/auth/user/event/${data.eventId}`
      );
      setCookie("judgeToken", res?.data.token);
      return res.data;
    } catch (error: any) {
      deleteCookie("judgeToken");
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

const judgeAuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(judgeAdminLogin.fulfilled, (state, action) => {
      state.judgeToken = action.payload.token;
      state.isAdmin = true;
      state.error = "";
    });
    builder.addCase(judgeAdminLogin.rejected, (state, action) => {
      state.error = action.payload as string;
    });

    builder.addCase(judgeLogin.fulfilled, (state, action) => {
      state.judgeName = action.payload;
      state.isAdmin = false;
      state.error = "";
    });
    builder.addCase(judgeLogin.rejected, (state, action) => {
      state.error = action.payload as string;
      state.judgeUser = null;
      state.judgeToken = "";
    });

    builder.addCase(getJudgeAdminUser.pending, (state, action) => {
      state.isLoading = true
    });
    builder.addCase(getJudgeAdminUser.fulfilled, (state, action) => {
      state.judgeUser = action.payload.user;
      state.judgeToken = action.payload.token;
      state.isLoading = false
    });
    builder.addCase(getJudgeAdminUser.rejected, (state, action) => {
      state.error = action.payload as string;
      state.judgeUser = null;
      state.judgeToken = "";
      state.isLoading = false
    });

    builder.addCase(judgeLogout.fulfilled, (state, action) => {
      state.judgeUser = null;
      state.judgeToken = "";
      state.error = "";
    });
  },
});

export const selectJudgeToken = (state: RootState) =>
  state.judgeAuth.judgeToken;
export const selectJudgeName = (state: RootState) => state.judgeAuth.judgeName;
export const selectError = (state: RootState) => state.judgeAuth.error;
export const selectJudgeUser = (state: RootState) => state.judgeAuth.judgeUser;
export const selectIsLoadingJudge = (state: RootState) => state.judgeAuth.isLoading;
export default judgeAuthSlice.reducer;
