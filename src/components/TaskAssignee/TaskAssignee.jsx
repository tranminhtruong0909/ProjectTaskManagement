// src/components/Task/TaskAssignee/TaskAssignee.jsx

import React, { useEffect, useState, useMemo } from "react";
import { Avatar, Popover, Spin, message, Input } from "antd";
import {
  UsersIcon,
  XIcon,
  MagnifierIcon,
} from "@/components/common/icon"; // ← Import custom icons

import { useSelector, useDispatch } from "react-redux";
import {
  fetchTaskAssigneesByTask,
  addTaskAssignee,
  removeTaskAssignee,
} from "@/store/slices/taskAssigneeSlice";

const { Search } = Input;

const TaskAssignee = ({ taskId }) => {
  const dispatch = useDispatch();

  const assignees = useSelector(
    (state) => state.taskAssignee.assigneesByTask[taskId] || []
  );
  const loadingAssignees = useSelector((state) => state.taskAssignee.loading);

  const boardMembers = useSelector((state) => state.boardMember.boardMembers || []);
  const allUsers = useSelector((state) => state.user.users || []);
  const boardMembersLoading = useSelector((state) => state.boardMember.loading);

  const [searchTerm, setSearchTerm] = useState("");
  const [popoverOpen, setPopoverOpen] = useState(false);

  useEffect(() => {
    if (taskId) {
      dispatch(fetchTaskAssigneesByTask(taskId));
    }
  }, [taskId, dispatch]);

  const getUserById = (userId) => allUsers.find((u) => u.id === userId);

  const getDisplayName = (user) => {
    if (!user) return "Thành viên";
    return user.fullName?.trim() || user.email || "Thành viên";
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
    return user.email?.[0]?.toUpperCase() || "?";
  };

  const availableMembers = useMemo(() => {
    return boardMembers.filter(
      (bm) =>
        !assignees.some((a) => a.boardMemberId === bm.id) &&
        !bm.isDeleted
    );
  }, [boardMembers, assignees]);

  const filteredMembers = useMemo(() => {
    if (!searchTerm.trim()) return availableMembers;

    const lowerTerm = searchTerm.toLowerCase();
    return availableMembers.filter((bm) => {
      const user = getUserById(bm.userId);
      const name = (user?.fullName || "").toLowerCase();
      const email = (user?.email || "").toLowerCase();
      return name.includes(lowerTerm) || email.includes(lowerTerm);
    });
  }, [availableMembers, searchTerm]);

  const handleAddAssignee = async (boardMemberId) => {
    try {
      await dispatch(addTaskAssignee({ taskId, boardMemberId })).unwrap();
      message.success("Giao việc thành công!");
      setSearchTerm("");
      setPopoverOpen(false);
    } catch {
      message.error("Giao việc thất bại");
    }
  };

  const handleRemoveAssignee = async (assigneeId) => {
    try {
      await dispatch(removeTaskAssignee(assigneeId)).unwrap();
      message.success("Bỏ giao việc thành công!");
    } catch {
      message.error("Bỏ giao việc thất bại");
    }
  };

  // Avatar assignee ngoài (chồng nhẹ)
  const renderAssigneeAvatar = (assignee) => {
    const bm = boardMembers.find((m) => m.id === assignee.boardMemberId);
    const user = bm ? getUserById(bm.userId) : null;

    return (
      <div key={assignee.id} className="-ml-2 first:ml-0">
        <Avatar
          src={user?.avatarUrl}
          style={{ backgroundColor: "#1890ff", border: "2px solid white" }}
          size={32}
        >
          {getInitials(user)}
        </Avatar>
      </div>
    );
  };

  // Nút mở popover: dùng UsersIcon thay cho dấu +
  const renderAddButton = () => (
    <Popover
      content={popoverContent}
      trigger="click"
      open={popoverOpen}
      onOpenChange={setPopoverOpen}
      placement="bottomLeft"
      overlayStyle={{ zIndex: 1000 }}
    >
      <div className="cursor-pointer -ml-2">
        <Avatar
          size={32}
          icon={<UsersIcon size={18} className="text-gray-600" />}
          style={{
            backgroundColor: "#f5f5f5",
            border: "2px dashed #d9d9d9",
          }}
          className="hover:border-gray-500 transition-all flex items-center justify-center"
        />
      </div>
    </Popover>
  );

  // Popover content
  const popoverContent = (
    <div className="w-80">
      {/* Tìm kiếm - dùng MagnifierIcon */}
      <div className="p-4 border-b">
        <p className="font-semibold text-base mb-3">Thành viên</p>
        <Search
          placeholder="Tìm kiếm thành viên..."
          allowClear
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="middle"
          prefix={<MagnifierIcon size={16} className="text-gray-500" />}
        />
      </div>

      {/* Danh sách gợi ý */}
      <div className="max-h-96 overflow-y-auto py-2">
        {boardMembersLoading ? (
          <div className="flex justify-center py-8">
            <Spin />
          </div>
        ) : filteredMembers.length === 0 ? (
          <p className="text-center text-gray-500 py-6 text-sm px-4">
            {searchTerm
              ? "Không tìm thấy thành viên nào"
              : boardMembers.length === 0
              ? "Board chưa có thành viên"
              : "Tất cả thành viên đã được giao"}
          </p>
        ) : (
          <div className="space-y-1">
            {filteredMembers.map((bm) => {
              const user = getUserById(bm.userId);

              return (
                <div
                  key={bm.id}
                  onClick={() => handleAddAssignee(bm.id)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition rounded mx-2"
                >
                  <Avatar size={36} src={user?.avatarUrl} style={{ backgroundColor: "#1890ff" }}>
                    {getInitials(user)}
                  </Avatar>
                  <p className="font-medium text-sm truncate">
                    {getDisplayName(user)}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Đang tham gia - dùng XIcon khi hover */}
      {assignees.length > 0 && (
        <div className="border-t mt-2 pt-3 px-4 pb-4">
          <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wider">
            Đang tham gia
          </p>
          <div className="space-y-2">
            {assignees.map((assignee) => {
              const bm = boardMembers.find((m) => m.id === assignee.boardMemberId);
              const user = bm ? getUserById(bm.userId) : null;

              return (
                <div
                  key={assignee.id}
                  className="group flex items-center justify-between px-2 py-2 hover:bg-gray-50 rounded transition"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <Avatar size={32} src={user?.avatarUrl} style={{ backgroundColor: "#1890ff" }}>
                      {getInitials(user)}
                    </Avatar>
                    <p className="text-sm font-medium truncate">
                      {getDisplayName(user)}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveAssignee(assignee.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1"
                  >
                    <XIcon size={16} className="text-red-500 hover:text-red-600" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex items-center gap-3">
      <UsersIcon size={20} className="text-gray-600" /> {/* Icon chính thay UserOutlined */}
      <span className="font-medium">Thành viên</span>

      <div className="flex items-center ml-2">
        {loadingAssignees ? (
          <Avatar size={32} />
        ) : assignees.length === 0 ? (
          <span className="text-gray-500 text-sm">Chưa có thành viên</span>
        ) : (
          <div className="flex items-center">
            {assignees.map((assignee) => renderAssigneeAvatar(assignee))}
          </div>
        )}

        {renderAddButton()}
      </div>
    </div>
  );
};

export default TaskAssignee;