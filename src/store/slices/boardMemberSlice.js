// src/store/slices/boardMemberSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getBoardMembersByBoardId,     // ← API mới
  createBoardMember,
  updateBoardMember,
  deleteBoardMember,
  getAllBoardMember,
} from "../../services/api/boardmemberAPI";

// Fetch thành viên chỉ của board hiện tại (tối ưu)
export const fetchBoardMembersByBoard = createAsyncThunk(
  "boardMember/fetchByBoard",
  async (boardId, { rejectWithValue }) => {
    try {
      const res = await getBoardMembersByBoardId(boardId);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi tải thành viên của board");
    }
  }
);

// Giữ lại fetchAll nếu cần ở nơi khác (ví dụ admin page), nhưng không dùng ở BoardsPage
export const fetchAllBoardMembers = createAsyncThunk(
  "boardMember/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllBoardMember();
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi tải danh sách thành viên board");
    }
  }
);

export const addBoardMember = createAsyncThunk(
  "boardMember/add",
  async ({ boardId, userId }, { rejectWithValue }) => {
    try {
      const res = await createBoardMember({ boardId, userId });
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Thêm thành viên thất bại");
    }
  }
);

export const removeBoardMember = createAsyncThunk(
  "boardMember/remove",
  async (boardMemberId, { rejectWithValue }) => {
    try {
      await deleteBoardMember(boardMemberId);
      return boardMemberId;
    } catch (err) {
      return rejectWithValue("Xóa thành viên thất bại");
    }
  }
);

export const updateBoardMemberRole = createAsyncThunk(
  "boardMember/updateRole",
  async ({ id, role, currentData }, { rejectWithValue }) => {
    try {
      const updatePayload = {
        id,
        boardId: currentData.boardId,
        userId: currentData.userId,
        role,
        joinedAt: currentData.joinedAt,
      };

      const res = await updateBoardMember(id, updatePayload);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Cập nhật quyền thất bại");
    }
  }
);

const boardMemberSlice = createSlice({
  name: "boardMember",
  initialState: {
    boardMembers: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearBoardMembers: (state) => {
      state.boardMembers = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch theo board
      .addCase(fetchBoardMembersByBoard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoardMembersByBoard.fulfilled, (state, action) => {
        state.loading = false;
        state.boardMembers = (action.payload || []).filter(bm => !bm.isDeleted);
      })
      .addCase(fetchBoardMembersByBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Thêm thành viên
      .addCase(addBoardMember.fulfilled, (state, action) => {
        const newMember = action.payload?.data ?? action.payload;
        if (newMember && !newMember.isDeleted) {
          state.boardMembers.push(newMember);
        }
      })

      // Xóa thành viên
      .addCase(removeBoardMember.fulfilled, (state, action) => {
        state.boardMembers = state.boardMembers.filter(bm => bm.id !== action.payload);
      })

      // Cập nhật role
      .addCase(updateBoardMemberRole.fulfilled, (state, action) => {
        const updated = action.payload?.data ?? action.payload;
        const index = state.boardMembers.findIndex(bm => bm.id === updated.id);
        if (index !== -1) {
          state.boardMembers[index] = { ...state.boardMembers[index], ...updated };
        }
      });
  },
});

export const { clearBoardMembers } = boardMemberSlice.actions;
export default boardMemberSlice.reducer;