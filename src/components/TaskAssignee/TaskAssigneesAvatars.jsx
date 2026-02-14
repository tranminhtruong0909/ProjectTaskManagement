// src/components/Task/TaskAssigneesAvatars/TaskAssigneesAvatars.jsx

import React from "react";
import { Avatar, Tooltip } from "antd";
import { useSelector } from "react-redux";

const TaskAssigneesAvatars = ({ taskId, maxDisplay = 3, avatarSize = 26 }) => {
  // Lấy assignee đã được lọc sạch từ slice (isDeleted = false)
  const assignees = useSelector(
    (state) => state.taskAssignee.assigneesByTask[taskId] || []
  );

  const boardMembers = useSelector((state) => state.boardMember.boardMembers || []);
  const allUsers = useSelector((state) => state.user.users || []);

  if (assignees.length === 0) return null;

  // Helper
  const getUserById = (userId) => allUsers.find((u) => u.id === userId);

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
    return user.email?.[0]?.toUpperCase() || "?";
  };

  const getDisplayName = (user) => {
    if (!user) return "Thành viên";
    return user.fullName?.trim() || user.email || "Thành viên";
  };

  const visible = assignees.slice(0, maxDisplay);
  const hiddenCount = assignees.length - maxDisplay;

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((assignee) => {
        const bm = boardMembers.find((m) => m.id === assignee.boardMemberId);
        const user = bm ? getUserById(bm.userId) : null;

        return (
          <Tooltip key={assignee.id} title={getDisplayName(user)}>
            <Avatar
              size={avatarSize}
              src={user?.avatarUrl}
              style={{
                backgroundColor: "#1890ff",
                border: "2px solid white",
              }}
            >
              {getInitials(user)}
            </Avatar>
          </Tooltip>
        );
      })}

      {hiddenCount > 0 && (
        <Avatar
          size={avatarSize}
          style={{
            backgroundColor: "#f0f0f0",
            color: "#666",
            border: "2px solid white",
            fontWeight: "bold",
          }}
        >
          +{hiddenCount}
        </Avatar>
      )}
    </div>
  );
};

export default TaskAssigneesAvatars;