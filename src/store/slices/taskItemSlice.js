// src/store/slices/taskItemSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllTaskItems,
  createTaskItem,
  updateTaskItem,
  deleteTaskItem,
  getTaskItemsByTaskListId,
} from "../../services/api/taskItemAPI";

export const fetchTaskItems = createAsyncThunk(
  "taskItem/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllTaskItems();
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi tải danh sách task item");
    }
  }
);

export const fetchTaskItemsByList = createAsyncThunk(
  "taskItem/fetchByList",
  async (taskListId, { rejectWithValue }) => {
    try {
      const res = await getTaskItemsByTaskListId(taskListId);
      return {
        taskListId,
        items: res.data ?? res ?? [],
      };
    } catch (err) {
      return rejectWithValue("Lỗi khi tải task items của list");
    }
  }
);

export const addTaskItem = createAsyncThunk(
  "taskItem/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await createTaskItem(data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Thêm task item thất bại");
    }
  }
);

export const updateTaskItemAction = createAsyncThunk(
  "taskItem/update",
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const res = await updateTaskItem(id, {
        id,
        ...updates,
      });
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Cập nhật task item thất bại");
    }
  }
);

export const removeTaskItem = createAsyncThunk(
  "taskItem/remove",
  async (id, { rejectWithValue }) => {
    try {
      await deleteTaskItem(id);
      return id;
    } catch (err) {
      return rejectWithValue("Xóa task item thất bại");
    }
  }
);

const taskItemSlice = createSlice({
  name: "taskItem",
  initialState: {
    taskItems: [],
    loading: false,
    error: null,
  },
  reducers: {
    // 1. Action cho kéo thả (giữ nguyên đã sửa tốt)
    reorderTaskItemsLocally: (state, action) => {
      const { listId, orderedTasks } = action.payload;

      const orderedMap = new Map();
      orderedTasks.forEach((task, index) => {
        orderedMap.set(task.id, {
          ...task,
          order: index + 1,
        });
      });

      state.taskItems = state.taskItems.map((task) => {
        if (orderedMap.has(task.id)) {
          return orderedMap.get(task.id);
        }
        return task;
      });
    },

    // 2. ACTION MỚI RIÊNG BIỆT: Cập nhật chi tiết một task (tên, ngày, label, hoàn thành, v.v.)
    updateTaskItemLocally: (state, action) => {
      const updatedTask = action.payload; // nhận toàn bộ task object đã được cập nhật

      const index = state.taskItems.findIndex((t) => t.id === updatedTask.id);
      if (index !== -1) {
        state.taskItems[index] = updatedTask; // thay thế hoàn toàn bằng dữ liệu mới
        // Hoặc dùng merge nếu muốn giữ các field không thay đổi:
        // state.taskItems[index] = { ...state.taskItems[index], ...updatedTask };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTaskItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaskItems.fulfilled, (state, action) => {
        state.loading = false;
        state.taskItems = (action.payload || []).filter((t) => !t.isDeleted);
      })
      .addCase(fetchTaskItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addTaskItem.fulfilled, (state, action) => {
        const newItem = action.payload?.data ?? action.payload;
        if (newItem && !newItem.isDeleted) {
          state.taskItems.push(newItem);
        }
      })
      .addCase(updateTaskItemAction.fulfilled, (state, action) => {
        const updated = action.payload?.data ?? action.payload;
        const index = state.taskItems.findIndex((t) => t.id === updated.id);
        if (index !== -1) {
          state.taskItems[index] = { ...state.taskItems[index], ...updated };
        }
      })
      .addCase(removeTaskItem.fulfilled, (state, action) => {
        state.taskItems = state.taskItems.filter((t) => t.id !== action.payload);
      })
      .addCase(fetchTaskItemsByList.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTaskItemsByList.fulfilled, (state, action) => {
        state.loading = false;
        const { taskListId, items } = action.payload;

        // Lọc bỏ các task cũ của list này (nếu có)
        const filtered = state.taskItems.filter(t => t.listId !== taskListId);

        // Thêm các task mới (chỉ những cái chưa bị xóa)
        const activeItems = items.filter(t => !t.isDeleted);
        state.taskItems = [...filtered, ...activeItems];
      })
      .addCase(fetchTaskItemsByList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      ;

  },
});

// Xuất cả 2 action
export const {
  reorderTaskItemsLocally,
  updateTaskItemLocally, // ← mới thêm
} = taskItemSlice.actions;

export default taskItemSlice.reducer;