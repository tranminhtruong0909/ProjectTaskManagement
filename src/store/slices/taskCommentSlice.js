// src/store/slices/taskCommentSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTaskCommentsByTaskId,
  createTaskComment,
  deleteTaskComment,
} from "../../services/api/taskCommentAPI";

export const fetchTaskCommentsByTask = createAsyncThunk(
  "taskComment/fetchByTask",
  async (taskId, { rejectWithValue }) => {
    try {
      const res = await getTaskCommentsByTaskId(taskId);
      let comments = res.data ?? res ?? [];

      // Lọc comment chưa bị xóa (nếu BE có isDeleted)
      comments = comments.filter((c) => !c.isDeleted);

      // Sắp xếp mới nhất trước
      comments.sort((a, b) => new Date(b.createdAt || b.createdDate) - new Date(a.createdAt || a.createdDate));

      return comments;
    } catch (err) {
      if (err.response?.status === 404) return [];
      return rejectWithValue("Lỗi tải danh sách bình luận");
    }
  }
);

export const addTaskComment = createAsyncThunk(
  "taskComment/add",
  async ({ taskId, boardMemberId, content }, { rejectWithValue }) => {
    try {
      if (!content?.trim()) {
        return rejectWithValue("Nội dung bình luận không được để trống");
      }

      const data = {
        taskId,
        boardMemberId,
        content: content.trim(),
        createdAt: new Date().toISOString(),
      };

      const res = await createTaskComment(data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Thêm bình luận thất bại");
    }
  }
);

export const removeTaskComment = createAsyncThunk(
  "taskComment/remove",
  async (commentId, { rejectWithValue }) => {
    try {
      await deleteTaskComment(commentId);
      return commentId;
    } catch (err) {
      return rejectWithValue("Xóa bình luận thất bại");
    }
  }
);

const taskCommentSlice = createSlice({
  name: "taskComment",
  initialState: {
    commentsByTask: {}, // { taskId: [comment1, comment2, ...] } chỉ chứa comment chưa xóa
    loading: false,
    error: null,
  },
  reducers: {
    clearCommentsForTask: (state, action) => {
      delete state.commentsByTask[action.payload];
    },
    clearAllComments: (state) => {
      state.commentsByTask = {};
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTaskCommentsByTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaskCommentsByTask.fulfilled, (state, action) => {
        state.loading = false;
        const taskId = action.meta.arg;
        state.commentsByTask[taskId] = action.payload;
      })
      .addCase(fetchTaskCommentsByTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addTaskComment.fulfilled, (state, action) => {
        const newComment = action.payload;
        if (!newComment || newComment.isDeleted) return;

        const taskId = newComment.taskId ?? action.meta.arg.taskId;
        if (!state.commentsByTask[taskId]) {
          state.commentsByTask[taskId] = [];
        }

        // Thêm vào đầu danh sách (mới nhất trước)
        state.commentsByTask[taskId].unshift(newComment);
      })

      // Remove
      .addCase(removeTaskComment.fulfilled, (state, action) => {
        const commentId = action.payload;
        Object.keys(state.commentsByTask).forEach((taskId) => {
          state.commentsByTask[taskId] = state.commentsByTask[taskId].filter(
            (c) => c.id !== commentId
          );
        });
      });
  },
});

export const { clearCommentsForTask, clearAllComments } = taskCommentSlice.actions;
export default taskCommentSlice.reducer;