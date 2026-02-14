// src/store/slices/taskListSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTaskListsByBoardId,     // ← API mới: lấy theo boardId
  createTaskList,
  updateTaskList as updateTaskListAPI,
  deleteTaskList,
} from "../../services/api/taskListAPI";

// Fetch task lists chỉ của 1 board cụ thể (tối ưu nhất)
export const fetchTaskListsByBoard = createAsyncThunk(
  "taskList/fetchByBoard",
  async (boardId, { rejectWithValue }) => {
    try {
      const res = await getTaskListsByBoardId(boardId);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi tải danh sách task list của board");
    }
  }
);

// Tạo task list mới
export const addTaskList = createAsyncThunk(
  "taskList/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await createTaskList(data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Thêm task list thất bại");
    }
  }
);

// Xóa task list (soft delete hoặc hard delete tùy backend)
export const removeTaskList = createAsyncThunk(
  "taskList/remove",
  async (id, { rejectWithValue }) => {
    try {
      await deleteTaskList(id);
      return id;
    } catch (err) {
      return rejectWithValue("Xóa task list thất bại");
    }
  }
);

// Cập nhật thứ tự các list (khi drag & drop)
export const updateTaskListOrder = createAsyncThunk(
  "taskList/updateOrder",
  async ({ updates }, { rejectWithValue }) => {
    try {
      const promises = updates.map((update) =>
        updateTaskListAPI(update.id, {
          id: update.id,
          name: update.name,
          boardId: update.boardId,
          order: update.order,
        })
      );
      await Promise.all(promises);
      return updates.map((u) => ({ id: u.id, order: u.order }));
    } catch (err) {
      return rejectWithValue("Cập nhật thứ tự thất bại");
    }
  }
);

// Cập nhật chung (tên list, v.v.)
export const updateTaskList = createAsyncThunk(
  "taskList/update",
  async ({ id, name, boardId, order }, { rejectWithValue }) => {
    try {
      const res = await updateTaskListAPI(id, {
        name,
        boardId,
        order: order ?? undefined,
      });
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Cập nhật thất bại");
    }
  }
);

const taskListSlice = createSlice({
  name: "taskList",
  initialState: {
    taskLists: [],
    loading: false,
    error: null,
  },
  reducers: {
    // Dùng để cập nhật tạm thời khi drag (optimistic UI)
    reorderTaskListsLocally: (state, action) => {
      state.taskLists = action.payload;
    },
    // Optional: xóa danh sách khi rời board
    clearTaskLists: (state) => {
      state.taskLists = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch theo board
      .addCase(fetchTaskListsByBoard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaskListsByBoard.fulfilled, (state, action) => {
        state.loading = false;
        state.taskLists = (action.payload || [])
          .filter((tl) => !tl.isDeleted)
          .sort((a, b) => a.order - b.order);
      })
      .addCase(fetchTaskListsByBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Thêm mới
      .addCase(addTaskList.fulfilled, (state, action) => {
        const newList = action.payload?.data ?? action.payload;
        if (newList && !newList.isDeleted) {
          state.taskLists.push(newList);
          state.taskLists.sort((a, b) => a.order - b.order);
        }
      })

      // Cập nhật thứ tự
      .addCase(updateTaskListOrder.fulfilled, (state, action) => {
        action.payload.forEach(({ id, order }) => {
          const list = state.taskLists.find((tl) => tl.id === id);
          if (list) list.order = order;
        });
        state.taskLists.sort((a, b) => a.order - b.order);
      })

      // Cập nhật tên hoặc field khác
      .addCase(updateTaskList.fulfilled, (state, action) => {
        const updated = action.payload?.data ?? action.payload;
        const index = state.taskLists.findIndex((tl) => tl.id === updated.id);
        if (index !== -1) {
          state.taskLists[index] = { ...state.taskLists[index], ...updated };
        }
      })

      // Xóa
      .addCase(removeTaskList.fulfilled, (state, action) => {
        state.taskLists = state.taskLists.filter((tl) => tl.id !== action.payload);
      });
  },
});

export const { reorderTaskListsLocally, clearTaskLists } = taskListSlice.actions;
export default taskListSlice.reducer;