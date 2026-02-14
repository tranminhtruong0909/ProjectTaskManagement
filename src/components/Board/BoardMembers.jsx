// src/components/Board/BoardMembers.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeBoardMember, updateBoardMemberRole } from '../../store/slices/boardMemberSlice';
import { CloseOutlined, EditOutlined } from '@ant-design/icons';
import { message, Select } from 'antd';

const { Option } = Select;

const BoardMembers = ({ currentUserRole, currentUserId }) => {
  const dispatch = useDispatch();

  // Lấy dữ liệu từ store
  const { boardMembers } = useSelector((state) => state.boardMember);
  const { users } = useSelector((state) => state.user);

  const [editingId, setEditingId] = useState(null);
  const [selectedRole, setSelectedRole] = useState("");

  // Quyền của user hiện tại: chỉ Admin/Owner mới được quản lý thành viên khác
  const isAdminOrOwner = currentUserRole === "Owner" || currentUserRole === "Admin";

  // Kết hợp thông tin user với board member
  // Vì boardMembers giờ đã chỉ chứa thành viên của board hiện tại → không cần filter boardId
  const membersInBoard = boardMembers
    .filter((bm) => !bm.isDeleted) // chỉ lấy chưa bị xóa
    .map((bm) => {
      const user = users.find((u) => u.id === bm.userId);
      return {
        ...bm,
        displayName: user?.fullName || user?.userName || user?.email || 'Unknown',
        avatarChar: (user?.fullName || user?.userName || user?.email || '?')
          .charAt(0)
          .toUpperCase(),
      };
    });

  const handleRemove = async (boardMemberId) => {
    try {
      await dispatch(removeBoardMember(boardMemberId)).unwrap();
      message.success("Xóa thành viên thành công");
    } catch {
      message.error("Xóa thành viên thất bại");
    }
  };

  const handleUpdateRole = async (boardMemberId) => {
    if (!selectedRole) {
      message.error("Vui lòng chọn vai trò");
      return;
    }

    const currentMember = boardMembers.find((bm) => bm.id === boardMemberId);
    if (!currentMember) return;

    try {
      await dispatch(
        updateBoardMemberRole({
          id: boardMemberId,
          role: selectedRole,
          currentData: {
            boardId: currentMember.boardId,
            userId: currentMember.userId,
            joinedAt: currentMember.joinedAt,
          },
        })
      ).unwrap();

      message.success("Cập nhật quyền thành công");
      setEditingId(null);
      setSelectedRole("");
    } catch {
      message.error("Cập nhật quyền thất bại");
    }
  };

  return (
    <div className="flex items-center -space-x-2">
      {membersInBoard.map((member) => {
        const isMe = member.userId === currentUserId;
        const canManage = isAdminOrOwner && !isMe; // Không tự xóa/sửa chính mình

        return (
          <div key={member.id} className="relative group" title={member.displayName}>
            {/* Avatar */}
            <div className="w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium border-2 border-white">
              {member.avatarChar}
            </div>

            {/* Nút quản lý - chỉ hiện khi hover và có quyền */}
            {canManage && (
              <>
                {/* Nút sửa role */}
                <button
                  onClick={() => {
                    setEditingId(member.id);
                    setSelectedRole(member.role);
                  }}
                  className="absolute -top-1 -left-1 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-green-600"
                >
                  <EditOutlined style={{ fontSize: 10 }} />
                </button>

                {/* Nút xóa thành viên */}
                <button
                  onClick={() => handleRemove(member.id)}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-600"
                >
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              </>
            )}

            {/* Popup đổi role */}
            {editingId === member.id && canManage && (
              <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white shadow-xl rounded-lg p-4 z-50 border whitespace-nowrap">
                <div className="text-sm font-medium mb-2">
                  Đổi vai trò cho <strong>{member.displayName}</strong>
                </div>
                <Select
                  value={selectedRole}
                  onChange={setSelectedRole}
                  style={{ width: 140 }}
                  size="small"
                >
                  <Option value="Admin">Admin</Option>
                  <Option value="Member">Member</Option>
                  {/* Nếu có Owner thì chỉ backend gán, không cho chọn ở đây */}
                </Select>
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => handleUpdateRole(member.id)}
                    className="text-xs bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Lưu
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(null);
                      setSelectedRole("");
                    }}
                    className="text-xs bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BoardMembers;