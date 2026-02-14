// src/store/slices/workspaceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getWorkspaceById, updateWorkspace } from "../../services/api/workspaceAPI";

/* ================= GET CURRENT WORKSPACE BY USER ID ================= */
export const fetchCurrentWorkspace = createAsyncThunk(
  "workspace/fetchCurrentWorkspace",
  async (_, { rejectWithValue }) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return rejectWithValue("Chưa đăng nhập");

      const res = await getWorkspaceById(user.id);
      const data = res.data ?? res;

      // Vì backend trả mảng → lấy workspace đầu tiên (giả định user chỉ có 1 workspace chính)
      if (Array.isArray(data) && data.length > 0) {
        return data[0]; // ← FIX: lấy phần tử đầu tiên
      }

      // Nếu không phải mảng hoặc rỗng → trả về null hoặc reject
      return rejectWithValue("Không tìm thấy workspace cho user này");
    } catch (err) {
      return rejectWithValue(err.response?.data || "Lỗi lấy workspace hiện tại");
    }
  }
);

/* ================= UPDATE WORKSPACE ================= */
export const updateWorkspaceThunk = createAsyncThunk(
  "workspace/updateWorkspace",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateWorkspace(id, data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Lỗi cập nhật workspace");
    }
  }
);

const workspaceSlice = createSlice({
  name: "workspace",
  initialState: {
    currentWorkspace: null,
    loadingDetail: false,
    error: null,
  },
  reducers: {
    clearCurrentWorkspace: (state) => {
      state.currentWorkspace = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch current workspace
      .addCase(fetchCurrentWorkspace.pending, (state) => {
        state.loadingDetail = true;
        state.error = null;
      })
      .addCase(fetchCurrentWorkspace.fulfilled, (state, action) => {
        state.loadingDetail = false;
        state.currentWorkspace = action.payload;
      })
      .addCase(fetchCurrentWorkspace.rejected, (state, action) => {
        state.loadingDetail = false;
        state.error = action.payload;
      })

      // Update workspace → cập nhật currentWorkspace
      .addCase(updateWorkspaceThunk.pending, (state) => {
        state.loadingDetail = true;
        state.error = null;
      })
      .addCase(updateWorkspaceThunk.fulfilled, (state, action) => {
        state.loadingDetail = false;
        state.currentWorkspace = action.payload;
      })
      .addCase(updateWorkspaceThunk.rejected, (state, action) => {
        state.loadingDetail = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentWorkspace } = workspaceSlice.actions;
export default workspaceSlice.reducer;