import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import workspaceReducer from "./slices/workspaceSlice";
import boardReducer from "./slices/boardSlice";
import boardMemberReducer from "./slices/boardMemberSlice";
import taskListReducer from "./slices/taskListSlice";
import taskItemReducer from "./slices/taskItemSlice";
import taskAssigneeReducer from "./slices/taskAssigneeSlice";
import taskCommentReducer from './slices/taskCommentSlice';
import taskAttachmentReducer from './slices/taskAttachmentSlice'; // ← THÊM DÒNG NÀY


const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    workspace: workspaceReducer,
    board: boardReducer,
    boardMember: boardMemberReducer,
    taskList: taskListReducer,
    taskItem: taskItemReducer,
    taskAssignee: taskAssigneeReducer,
    taskComment: taskCommentReducer,
    taskAttachment: taskAttachmentReducer, // ← THÊM DÒNG NÀY (key là taskAttachment)
  },
});

export default store;