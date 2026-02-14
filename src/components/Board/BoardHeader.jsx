// components/Board/BoardHeader.jsx
import React, { useState } from 'react';
import BoardMembers from './BoardMembers';
import { Modal, Select, message } from 'antd';
import { PlusOutlined, DownOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { addBoardMember } from '../../store/slices/boardMemberSlice';
import CreateTaskListForm from '../TaskList/CreateTaskListForm';
import { addTaskList } from '../../store/slices/taskListSlice';

const { Option } = Select;

const BoardHeader = ({ boardName, boardId, viewMode, onViewChange }) => {
  const dispatch = useDispatch();

  // State cho dropdown view
  const [showViewDropdown, setShowViewDropdown] = useState(false);

  // State cho modal thêm thành viên
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  // State cho modal thêm task list
  const [isTaskListModalOpen, setIsTaskListModalOpen] = useState(false);

  const { users } = useSelector((state) => state.user);
  const { boardMembers } = useSelector((state) => state.boardMember);
  const { taskLists } = useSelector((state) => state.taskList);
  const authUser = useSelector((state) => state.auth?.user);

  const currentUserId = authUser?.id;

  const myMembership = boardMembers.find(
    bm => bm.boardId === boardId && bm.userId === currentUserId && !bm.isDeleted
  );
  const myRole = myMembership?.role;
  const isAdminOrOwner = myRole === "Owner" || myRole === "Admin";

  const currentMemberUserIds = boardMembers
    .filter(bm => bm.boardId === boardId && !bm.isDeleted)
    .map(bm => bm.userId);

  const availableUsers = users.filter(user => !currentMemberUserIds.includes(user.id));

  const nextOrder = taskLists
    .filter(tl => tl.boardId === boardId && !tl.isDeleted)
    .length;

  const handleAddMember = async () => {
    if (!selectedUserId) {
      message.error("Vui lòng chọn một thành viên");
      return;
    }

    try {
      await dispatch(addBoardMember({ boardId, userId: selectedUserId })).unwrap();
      message.success("Thêm thành viên thành công!");
      setIsMemberModalOpen(false);
      setSelectedUserId(null);
    } catch (err) {
      message.error("Thêm thành viên thất bại");
    }
  };

  const handleCreateTaskList = async ({ name }) => {
    if (!name.trim()) {
      message.error("Tên danh sách không được để trống");
      return;
    }

    try {
      await dispatch(addTaskList({
        name: name.trim(),
        boardId: Number(boardId),
        order: nextOrder,
      })).unwrap();

      message.success("Tạo danh sách thành công!");
      setIsTaskListModalOpen(false);
    } catch (err) {
      message.error("Tạo danh sách thất bại");
      console.error(err);
    }
  };

  return (
    <div className="flex justify-between items-center pb-4 pt-4 px-8">
      {/* Phần tên board + dropdown view */}
      <div className="flex items-center gap-3 relative">
        <h2 className="text-2xl font-bold">{boardName}</h2>

        {/* Dropdown chọn view */}
        <div className="relative">
          <button
            onClick={() => setShowViewDropdown(!showViewDropdown)}
            className="flex items-center gap-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium transition-colors"
          >
            {viewMode === 'kanban' ? 'Kanban' : 'Calendar'}
            <DownOutlined className="text-xs" />
          </button>

          {showViewDropdown && (
            <div className="absolute top-full left-0 mt-1 w-36 bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden">
              <button
                onClick={() => {
                  onViewChange('kanban');
                  setShowViewDropdown(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                  viewMode === 'kanban' ? 'bg-gray-100 font-medium' : ''
                }`}
              >
                Kanban
              </button>
              <button
                onClick={() => {
                  onViewChange('calendar');
                  setShowViewDropdown(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                  viewMode === 'calendar' ? 'bg-gray-100 font-medium' : ''
                }`}
              >
                Calendar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Phần bên phải - giữ nguyên 100% logic cũ */}
      <div className="flex items-center gap-4">
        {isAdminOrOwner && (
          <button
            onClick={() => setIsTaskListModalOpen(true)}
            className="bg-[#636AE8] text-white px-4 py-2 rounded hover:bg-[#636AE8]/90 flex items-center gap-2"
          >
            <PlusOutlined style={{ color: "white" }} />
            <span className="text-white">Thêm danh sách</span>
          </button>
        )}
        <div className="w-px h-6 bg-gray-300"></div>
        <span className="text-gray-600 font-medium">Thành viên</span>

        <div className="flex items-center gap-2">
          <BoardMembers boardId={boardId} currentUserRole={myRole} currentUserId={currentUserId} />

          {isAdminOrOwner && (
            <button
              onClick={() => setIsMemberModalOpen(true)}
              className="w-8 h-8 bg-gray-300 hover:bg-gray-400 rounded-full flex items-center justify-center text-gray-600 transition"
            >
              <PlusOutlined />
            </button>
          )}
        </div>
      </div>

      {/* Modal thêm thành viên - giữ nguyên */}
      <Modal
        title="Thêm thành viên vào board"
        open={isMemberModalOpen}
        onOk={handleAddMember}
        onCancel={() => {
          setIsMemberModalOpen(false);
          setSelectedUserId(null);
        }}
        okText="Thêm"
        cancelText="Hủy"
        okButtonProps={{ disabled: !selectedUserId }}
      >
        <Select
          placeholder="Chọn thành viên"
          style={{ width: '100%' }}
          onChange={setSelectedUserId}
          value={selectedUserId}
        >
          {availableUsers.map((user) => (
            <Option key={user.id} value={user.id}>
              {user.fullName || user.userName || user.email}
            </Option>
          ))}
        </Select>
      </Modal>

      {/* Modal tạo Task List mới - giữ nguyên */}
      {isTaskListModalOpen && (
        <CreateTaskListForm
          onClose={() => setIsTaskListModalOpen(false)}
          onSubmit={handleCreateTaskList}
        />
      )}
    </div>
  );
};

export default BoardHeader;