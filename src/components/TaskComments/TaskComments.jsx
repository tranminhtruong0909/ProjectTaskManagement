// src/components/Task/TaskComment/TaskComments.jsx

import React, { useEffect, useState, useRef } from "react";
import { Avatar, Spin, message, Input, Button } from "antd";
import {
  MessageCircleIcon,
  SendIcon,
} from "@/components/common/icon";

import { useSelector, useDispatch } from "react-redux";
import {
  fetchTaskCommentsByTask,
  addTaskComment,
  removeTaskComment,
} from "@/store/slices/taskCommentSlice";

const { TextArea } = Input;

const TaskComments = ({ taskId }) => {
  const dispatch = useDispatch();
  const textareaRef = useRef(null);

  const comments = useSelector(
    (state) => state.taskComment.commentsByTask[taskId] || []
  );
  const loading = useSelector((state) => state.taskComment.loading);

  const boardMembers = useSelector((state) => state.boardMember.boardMembers || []);
  const allUsers = useSelector((state) => state.user.users || []);

  const [commentText, setCommentText] = useState("");

  
  const getCurrentUserFromLocalStorage = () => {
    try {
      const userJson = localStorage.getItem("user"); // Key chính xác bạn đang dùng
      if (userJson) {
        return JSON.parse(userJson);
      }
    } catch (error) {
      console.error("Lỗi parse user từ localStorage:", error);
    }
    return null;
  };

  const currentUser = getCurrentUserFromLocalStorage();

  // Tự động fetch comments khi mở task
  useEffect(() => {
    if (taskId) {
      dispatch(fetchTaskCommentsByTask(taskId));
    }
  }, [taskId, dispatch]);

  // Helper functions
  const getUserById = (userId) => allUsers.find((u) => u.id === userId);
  const getBoardMemberById = (bmId) => boardMembers.find((m) => m.id === bmId);

  const getDisplayName = (user) => {
    if (!user) return "Thành viên";
    return user.fullName?.trim() || user.username || user.email || "Thành viên";
  };

  const getInitials = (user) => {
    if (!user) return "?";
    if (user.fullName?.trim()) {
      return user.fullName
        .trim()
        .split(" ")
        .map((n) => n?.[0] || "")
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    if (user.username) {
      return user.username.slice(0, 2).toUpperCase();
    }
    return user.email?.[0]?.toUpperCase() || "?";
  };

  // Tìm boardMember hiện tại của user đăng nhập
  const currentBoardMember = boardMembers.find(
    (bm) => bm.userId === currentUser?.id && !bm.isDeleted
  );

  // Hàm thêm bình luận - GỬI ĐẦY ĐỦ USERID
  const handleAddComment = async () => {
    const trimmedText = commentText.trim();
    if (!trimmedText) {
      message.warning("Vui lòng nhập nội dung bình luận");
      return;
    }

    if (!currentUser) {
      message.error("Bạn chưa đăng nhập");
      return;
    }

    if (!currentBoardMember) {
      message.error("Bạn không phải thành viên board, không thể bình luận");
      return;
    }

    try {
      await dispatch(
        addTaskComment({
          taskId,
          boardMemberId: currentBoardMember.id,
          userId: currentUser.id,           // GỬI USERID ĐI ĐÂY TRƯỜNG ƠI!
          content: trimmedText,
        })
      ).unwrap();

      message.success("Đã thêm bình luận");
      setCommentText("");
      textareaRef.current?.focus();
    } catch (err) {
      console.error("Lỗi thêm bình luận:", err);
      message.error("Thêm bình luận thất bại");
    }
  };

  // Xóa bình luận
  const handleRemoveComment = async (commentId) => {
    try {
      await dispatch(removeTaskComment(commentId)).unwrap();
      message.success("Đã xóa bình luận");
    } catch {
      message.error("Xóa bình luận thất bại");
    }
  };

  // Hỗ trợ Enter gửi, Shift + Enter xuống dòng
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <div className="mt-6 border-t pt-6">
      {/* Tiêu đề Bình luận */}
      <div className="flex items-center gap-3 mb-5">
        <MessageCircleIcon size={22} className="text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">
          Bình luận {comments.length > 0 && `(${comments.length})`}
        </h3>
      </div>

      {/* Danh sách bình luận */}
      <div className="max-h-96 overflow-y-auto mb-6 pr-1">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spin />
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <MessageCircleIcon size={56} className="mx-auto mb-4 text-gray-300" />
            <p className="text-base">Chưa có bình luận nào</p>
            <p className="text-sm mt-2">Hãy là người đầu tiên bình luận!</p>
          </div>
        ) : (
          <div className="space-y-5">
            {comments.map((comment) => {
              const bm = getBoardMemberById(comment.boardMemberId);
              const user = bm ? getUserById(bm.userId) : null;
              const isOwnComment = bm?.id === currentBoardMember?.id;

              return (
                <div key={comment.id} className="group flex gap-4">
                  <Avatar
                    size={40}
                    src={user?.avatarUrl}
                    style={{ backgroundColor: "#1890ff", flexShrink: 0 }}
                  >
                    {getInitials(user)}
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="bg-gray-100 rounded-2xl px-5 py-4 inline-block max-w-full">
                      <p className="font-semibold text-sm text-gray-900">
                        {getDisplayName(user)}
                      </p>
                      <p className="text-sm text-gray-800 mt-2 break-words whitespace-pre-wrap">
                        {comment.content}
                      </p>
                    </div>

                    {isOwnComment && (
                      <button
                        onClick={() => handleRemoveComment(comment.id)}
                        className="mt-2 text-xs text-red-500 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Xóa
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Ô nhập bình luận */}
      <div className="flex gap-4">
        <Avatar
          size={40}
          src={currentUser?.avatarUrl}
          style={{ backgroundColor: "#1890ff", flexShrink: 0 }}
        >
          {getInitials(currentUser)}
        </Avatar>

        <div className="flex-1">
          <TextArea
            ref={textareaRef}
            placeholder={
              !currentUser
                ? "Bạn cần đăng nhập để bình luận"
                : !currentBoardMember
                ? "Bạn không phải thành viên board"
                : "Viết bình luận..."
            }
            autoSize={{ minRows: 1, maxRows: 6 }}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={!currentUser || !currentBoardMember}
            className="resize-none rounded-xl border-gray-300 focus:border-blue-500"
          />

          <div className="mt-3 flex justify-between items-center">
            <span className="text-xs text-gray-500">
              Enter để gửi • Shift + Enter để xuống dòng
            </span>

            <Button
              type="primary"
              size="middle"
              icon={<SendIcon size={16} />}
              onClick={handleAddComment}
              disabled={!commentText.trim() || !currentUser || !currentBoardMember}
            >
              Gửi
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskComments;