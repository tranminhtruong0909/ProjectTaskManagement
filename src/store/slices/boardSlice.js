// src/store/slices/boardSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getBoardsByWorkspaceId,
  createBoard,
  updateBoard,
  deleteBoard,
  getBoardsByUserId, // ← BỔ SUNG: import hàm API mới
} from "../../services/api/boardAPI";

// Fetch danh sách board theo workspaceId (giữ lại nếu cần dùng sau)
export const fetchBoardsByWorkspace = createAsyncThunk(
  "board/fetchBoardsByWorkspace",
  async (workspaceId, { rejectWithValue }) => {
    try {
      const res = await getBoardsByWorkspaceId(workspaceId);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Lỗi tải danh sách board của workspace");
    }
  }
);

// Fetch danh sách board theo userId (API mới bạn yêu cầu)
export const fetchBoardsByUser = createAsyncThunk(
  "board/fetchBoardsByUser",
  async (_, { rejectWithValue }) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) {
        return rejectWithValue("Chưa đăng nhập hoặc không tìm thấy userId");
      }

      const res = await getBoardsByUserId(user.id);
      return res.data ?? res; // trả về mảng boards
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Lỗi tải danh sách board của user");
    }
  }
);

// Tạo board mới
export const createNewBoard = createAsyncThunk(
  "board/createNewBoard",
  async (boardData, { rejectWithValue }) => {
    try {
      const { currentUserId, ...data } = boardData;
      if (!currentUserId) {
        return rejectWithValue("Thiếu currentUserId");
      }
      const res = await createBoard(currentUserId, data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Tạo board thất bại");
    }
  }
);

// Cập nhật board
export const updateExistingBoard = createAsyncThunk(
  "board/updateExistingBoard",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateBoard(id, data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Cập nhật board thất bại");
    }
  }
);

// Xóa board
export const deleteExistingBoard = createAsyncThunk(
  "board/deleteExistingBoard",
  async (id, { rejectWithValue }) => {
    try {
      await deleteBoard(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Xóa board thất bại");
    }
  }
);

const boardSlice = createSlice({
  name: "board",
  initialState: {
    boards: [],                // danh sách boards
    currentBoardId: null,      // ID board đang mở / chọn
    loading: false,
    error: null,
  },
  reducers: {
    // Xóa toàn bộ danh sách boards (khi logout hoặc chuyển workspace lớn)
    clearBoards: (state) => {
      state.boards = [];
      state.currentBoardId = null;
    },

    // Set board hiện tại (khi click vào board để đi vào trang chi tiết)
    setCurrentBoardId: (state, action) => {
      state.currentBoardId = action.payload;
    },

    // Reset currentBoardId mà không xóa danh sách
    clearCurrentBoardId: (state) => {
      state.currentBoardId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch boards theo userId (API mới)
      .addCase(fetchBoardsByUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoardsByUser.fulfilled, (state, action) => {
        state.loading = false;
        state.boards = action.payload || []; // đảm bảo là mảng
      })
      .addCase(fetchBoardsByUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch boards theo workspaceId (giữ lại nếu cần)
      .addCase(fetchBoardsByWorkspace.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoardsByWorkspace.fulfilled, (state, action) => {
        state.loading = false;
        state.boards = action.payload || [];
      })
      .addCase(fetchBoardsByWorkspace.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Tạo board mới → thêm vào danh sách ngay (optimistic update)
      .addCase(createNewBoard.pending, (state) => {
        state.loading = true;
      })
      .addCase(createNewBoard.fulfilled, (state, action) => {
        state.loading = false;
        const newBoard = action.payload;
        if (newBoard?.id) {
          state.boards.push(newBoard);
        }
      })
      .addCase(createNewBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Cập nhật board → cập nhật trong danh sách
      .addCase(updateExistingBoard.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateExistingBoard.fulfilled, (state, action) => {
        state.loading = false;
        const updatedBoard = action.payload;
        const index = state.boards.findIndex((b) => b.id === updatedBoard?.id);
        if (index !== -1) {
          state.boards[index] = updatedBoard;
        }
      })
      .addCase(updateExistingBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Xóa board → loại khỏi danh sách
      .addCase(deleteExistingBoard.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteExistingBoard.fulfilled, (state, action) => {
        state.loading = false;
        const deletedId = action.payload;
        state.boards = state.boards.filter((b) => b.id !== deletedId);

        // Nếu board đang mở bị xóa → reset currentBoardId
        if (state.currentBoardId === deletedId) {
          state.currentBoardId = null;
        }
      })
      .addCase(deleteExistingBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearBoards,
  setCurrentBoardId,
  clearCurrentBoardId,
} = boardSlice.actions;

export default boardSlice.reducer;