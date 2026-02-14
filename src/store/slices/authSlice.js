// src/store/slices/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import { login, register } from "../../services/api/authAPI";

/* ===== LOGIN ===== */
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await login(credentials);

      if (!res.isSuccess) {
        return rejectWithValue(res.message);
      }

      const token = res.data.accessToken;
      const decoded = jwtDecode(token);

      localStorage.setItem("token", token);
      localStorage.setItem("role", decoded.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      return {
        user: res.data.user,
        role: decoded.role,
        token,
      };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Đăng nhập thất bại"
      );
    }
  }
);

/* ===== REGISTER ===== */
export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      const res = await register(data);

      if (!res.isSuccess) {
        return rejectWithValue(res.message);
      }

      return res.message || "Đăng ký thành công";
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Đăng ký thất bại"
      );
    }
  }
);

/* ===== LOGOUT – mới thêm, async để có thể await ===== */
export const logoutUser = createAsyncThunk("auth/logout", async () => {
  localStorage.clear();
  return true;
});



const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  role: localStorage.getItem("role") || null,
  token: localStorage.getItem("token") || null,
  isActive: localStorage.getItem("isActive") === "true",
  isFirstLogin: localStorage.getItem("isFirstLogin") === "true",
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,
  registerSuccess: false,
  
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearRegisterSuccess: (state) => {
      state.registerSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      /* ===== LOGIN ===== */
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.role = action.payload.role;
        state.token = action.payload.token;
        state.isActive = action.payload.isActive;
        state.isFirstLogin = action.payload.isFirstLogin;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })

      /* ===== REGISTER ===== */
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.registerSuccess = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.registerSuccess = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.registerSuccess = false;
      })

      /* ===== LOGOUT ===== */
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.role = null;
        state.token = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.error = null;
      });
  },
});

export const { clearError, clearRegisterSuccess } = authSlice.actions;

export default authSlice.reducer;