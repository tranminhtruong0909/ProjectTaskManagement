// src/store/slices/taskAssigneeSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTaskAssigneesByTaskId,
  createTaskAssignee,
  deleteTaskAssignee, // ← Đây là soft delete (set isDeleted = true)
} from "../../services/api/taskAssigneeAPI";

export const fetchTaskAssigneesByTask = createAsyncThunk(
  "taskAssignee/fetchByTask",
  async (taskId, { rejectWithValue }) => {
    try {
      const res = await getTaskAssigneesByTaskId(taskId);
      let assignees = res.data ?? res ?? [];

      // LỌC CHỈ LẤY ASSIGNEE CHƯA BỊ XÓA (isDeleted === false)
      assignees = assignees.filter((assignee) => !assignee.isDeleted);

      return assignees;
    } catch (err) {
      if (err.response?.status === 404) return [];
      return rejectWithValue("Lỗi tải danh sách thành viên được giao");
    }
  }
);

export const addTaskAssignee = createAsyncThunk(
  "taskAssignee/add",
  async ({ taskId, boardMemberId }, { rejectWithValue, getState }) => {
    try {
      // Optional: kiểm tra boardMember còn active không
      const state = getState();
      const boardMembers = state.boardMember.boardMembers || [];
      const bm = boardMembers.find((m) => m.id === boardMemberId);
      if (bm && bm.isDeleted) {
        return rejectWithValue("Thành viên này đã bị xóa khỏi board");
      }

      const data = {
        taskId,
        boardMemberId,
        assignedAt: new Date().toISOString(),
      };

      const res = await createTaskAssignee(data);
      const newAssignee = res.data ?? res;

      // Backend trả về assignee mới với isDeleted = false → ok
      return newAssignee;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Giao việc thất bại");
    }
  }
);

export const removeTaskAssignee = createAsyncThunk(
  "taskAssignee/remove",
  async (assigneeId, { rejectWithValue }) => {
    try {
      // API này chỉ soft delete → set isDeleted = true
      await deleteTaskAssignee(assigneeId);
      return assigneeId;
    } catch (err) {
      return rejectWithValue("Hủy giao việc thất bại");
    }
  }
);

const taskAssigneeSlice = createSlice({
  name: "taskAssignee",
  initialState: {
    assigneesByTask: {}, // chỉ chứa assignee có isDeleted = false
    loading: false,
    error: null,
  },
  reducers: {
    clearAssigneesForTask: (state, action) => {
      delete state.assigneesByTask[action.payload];
    },
    clearAllAssignees: (state) => {
      state.assigneesByTask = {};
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTaskAssigneesByTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaskAssigneesByTask.fulfilled, (state, action) => {
        state.loading = false;
        const taskId = action.meta.arg;
        state.assigneesByTask[taskId] = action.payload; // đã lọc isDeleted = false
      })
      .addCase(fetchTaskAssigneesByTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addTaskAssignee.fulfilled, (state, action) => {
        const newAssignee = action.payload?.data ?? action.payload;
        if (!newAssignee || newAssignee.isDeleted) return; // an toàn

        const taskId = newAssignee.taskId ?? action.meta.arg.taskId;
        if (!state.assigneesByTask[taskId]) {
          state.assigneesByTask[taskId] = [];
        }

        // Tránh trùng
        if (!state.assigneesByTask[taskId].some((a) => a.id === newAssignee.id)) {
          state.assigneesByTask[taskId].push(newAssignee);
        }
      })

      // Remove (soft delete)
      .addCase(removeTaskAssignee.fulfilled, (state, action) => {
        const assigneeId = action.payload;
        Object.keys(state.assigneesByTask).forEach((taskId) => {
          state.assigneesByTask[taskId] = state.assigneesByTask[taskId].filter(
            (a) => a.id !== assigneeId
          );
        });
      });
  },
});

export const { clearAssigneesForTask, clearAllAssignees } = taskAssigneeSlice.actions;
export default taskAssigneeSlice.reducer;