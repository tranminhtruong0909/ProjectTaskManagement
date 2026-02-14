// src/store/slices/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUserById, getAllUsers, updateUser, deleteUser } from "../../services/api/userAPI";

export const fetchCurrentUserById = createAsyncThunk(
  "user/fetchCurrentUserById",
  async (_, { rejectWithValue }) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return rejectWithValue("Không tìm thấy userId");
      const res = await getUserById(user.id);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi lấy thông tin user");
    }
  }
);

export const fetchAllUsers = createAsyncThunk(
  "user/fetchAllUsers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllUsers();
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi lấy danh sách user");
    }
  }
);

// THUNK MỚI: Lấy TẤT CẢ user (kể cả đã xóa) – dùng riêng cho Admin Dashboard
export const fetchAllUsersIncludingDeleted = createAsyncThunk(
  "user/fetchAllUsersIncludingDeleted",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllUsers(); // API trả về tất cả
      return res.data ?? res; // Không filter gì cả
    } catch (err) {
      return rejectWithValue("Lỗi lấy danh sách user đầy đủ");
    }
  }
);

export const updateUserThunk = createAsyncThunk(
  "user/updateUser",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateUser(id, data);
      return res.data ?? res;
    } catch (err) {
      return rejectWithValue("Lỗi cập nhật user");
    }
  }
);

export const deleteUserThunk = createAsyncThunk(
  "user/deleteUser",
  async (id, { rejectWithValue }) => {
    try {
      await deleteUser(id);
      return id;
    } catch (err) {
      return rejectWithValue("Lỗi xoá user");
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    currentUser: null,
    users: [],                          // Chỉ user active (giữ nguyên logic cũ)
    allUsersIncludingDeleted: [],       // MỚI: Tất cả user kể cả đã xóa
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.currentUser = null;
      state.users = [];
      state.allUsersIncludingDeleted = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // === Giữ nguyên các addCase cũ ===
      .addCase(fetchCurrentUserById.pending, (state) => { state.loading = true; })
      .addCase(fetchCurrentUserById.fulfilled, (state, action) => { state.loading = false; state.currentUser = action.payload; })
      .addCase(fetchCurrentUserById.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(fetchAllUsers.pending, (state) => { state.loading = true; })
      .addCase(fetchAllUsers.fulfilled, (state, action) => { 
        state.loading = false; 
        state.users = (action.payload || []).filter(u => !u.isDeleted); 
      })
      .addCase(fetchAllUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(updateUserThunk.pending, (state) => { state.loading = true; })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.map(u => u.id === action.payload.id ? action.payload : u);
        if (state.currentUser?.id === action.payload.id) state.currentUser = action.payload;
      })
      .addCase(updateUserThunk.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(deleteUserThunk.pending, (state) => { state.loading = true; })
      .addCase(deleteUserThunk.fulfilled, (state, action) => { 
        state.loading = false; 
        state.users = state.users.filter(u => u.id !== action.payload); 
      })
      .addCase(deleteUserThunk.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // === Thêm xử lý cho thunk mới ===
      .addCase(fetchAllUsersIncludingDeleted.pending, (state) => { state.loading = true; })
      .addCase(fetchAllUsersIncludingDeleted.fulfilled, (state, action) => {
        state.loading = false;
        state.allUsersIncludingDeleted = action.payload || [];
      })
      .addCase(fetchAllUsersIncludingDeleted.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;