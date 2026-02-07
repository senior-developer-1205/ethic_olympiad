// authSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { deleteCookie, getCookie, setCookie } from "cookies-next";
import { axiosClient } from "@/config/axios";

interface AuthState {
  managementUser: any | null;
  managementToken: string | null;
  error: string | null;
  isLoading: boolean | null;
}

const initialState: AuthState = {
  managementUser: null,
  managementToken: getCookie("managementToken") || "",
  error: "",
  isLoading: false,
};
export const register = createAsyncThunk(
  "auth/register",
  async (formValue: any, thunkAPI) => {
    try {
      const res = await axiosClient.post("/auth/register", formValue);
      
      setCookie("managementToken", res?.data.token);
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (formValue: any, thunkAPI) => {
    try {
      const res = await axiosClient.post("/auth/login", formValue);
      
      setCookie("managementToken", res?.data.token);
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const logout = createAsyncThunk('auth/logout', () => {
  deleteCookie('managementToken')
  return null
})

export const getmanagementUser = createAsyncThunk("auth/managementUser", async (data: any, thunkAPI) => {
    try {
      const res = await axiosClient.get("/auth/user");
      setCookie("managementToken", res?.data.token);
      return res.data;
    } catch (error: any) {
      deleteCookie("managementToken");
      return thunkAPI.rejectWithValue(error.response.data.message);
  }
  }
);


const managementAuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(register.fulfilled, (state, action) => {
      state.managementUser = action.payload.user;
      state.managementToken = action.payload.token;
    });
    builder.addCase(register.rejected, (state, action) => {
      state.error = action.payload as string;
    });

    builder.addCase(login.fulfilled, (state, action) => {
      state.managementUser = action.payload.user;
      state.managementToken = action.payload.token;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.error = action.payload as string;
    });

    builder.addCase(logout.fulfilled, (state, action) => {
      state.managementUser = null;
      state.managementToken = "";
    });


    builder.addCase(getmanagementUser.pending, (state, action) => {
      state.isLoading = true
    });
    builder.addCase(getmanagementUser.fulfilled, (state, action) => {
      state.managementUser = action.payload.user;
      state.managementToken = action.payload.token;
      state.isLoading = false
    });
    builder.addCase(getmanagementUser.rejected, (state, action) => {
      state.error = action.payload as string;
      state.managementUser = null;
      state.managementToken = "";
      state.isLoading = false
    });
    
  },
});

export const selectmanagementToken = (state: RootState) => state.managementAuth.managementToken;
export const selectError = (state: RootState) => state.managementAuth.error;
export const selectmanagementUser = (state: RootState) => state.managementAuth.managementUser;
export const selectIsLoadingManagerment = (state: RootState) => state.managementAuth.isLoading;
export default managementAuthSlice.reducer;
