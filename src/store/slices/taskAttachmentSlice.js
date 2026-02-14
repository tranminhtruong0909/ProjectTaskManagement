// src/store/slices/taskAttachmentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAttachmentsByTaskId, // API bạn cần thêm vào taskAttachmentAPI.js
  createAttachment,
  deleteAttachment,
} from "../../services/api/taskAttachmentAPI";

export const fetchAttachmentsByTask = createAsyncThunk(
  "taskAttachment/fetchByTask",
  async (taskId, { rejectWithValue }) => {
    try {
      const res = await getAttachmentsByTaskId(taskId);
      return res.data ?? res ?? [];
    } catch (err) {
      if (err.response?.status === 404) return [];
      return rejectWithValue("Lỗi tải danh sách đính kèm");
    }
  }
);

export const addAttachment = createAsyncThunk(
  "taskAttachment/add",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await createAttachment(formData);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Thêm đính kèm thất bại");
    }
  }
);

export const removeAttachment = createAsyncThunk(
  "taskAttachment/remove",
  async (id, { rejectWithValue }) => {
    try {
      await deleteAttachment(id);
      return id;
    } catch (err) {
      return rejectWithValue("Xóa đính kèm thất bại");
    }
  }
);

const taskAttachmentSlice = createSlice({
  name: "taskAttachment",
  initialState: {
    attachmentsByTask: {}, // { taskId: [att1, att2, ...] }
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAttachmentsByTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAttachmentsByTask.fulfilled, (state, action) => {
        state.loading = false;
        const taskId = action.meta.arg;
        state.attachmentsByTask[taskId] = action.payload;
      })
      .addCase(fetchAttachmentsByTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addAttachment.fulfilled, (state, action) => {
        const newAtt = action.payload;
        const taskId = newAtt.taskId;
        if (!state.attachmentsByTask[taskId]) {
          state.attachmentsByTask[taskId] = [];
        }
        state.attachmentsByTask[taskId].push(newAtt);
      })

      .addCase(removeAttachment.fulfilled, (state, action) => {
        const id = action.payload;
        Object.keys(state.attachmentsByTask).forEach((taskId) => {
          state.attachmentsByTask[taskId] = state.attachmentsByTask[taskId].filter(
            (att) => att.id !== id
          );
        });
      });
  },
});

export default taskAttachmentSlice.reducer;