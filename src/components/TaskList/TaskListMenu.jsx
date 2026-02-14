// src/components/TaskList/TaskListMenu.jsx
import React, { useState } from 'react';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Modal, Input, message } from 'antd';
import { useDispatch } from 'react-redux';
import { updateTaskList, removeTaskList } from '../../store/slices/taskListSlice';

const TaskListMenu = ({ taskList }) => {
  const dispatch = useDispatch();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newName, setNewName] = useState(taskList.name);

  // THÊM STATE CHO MODAL XÓA
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleUpdateName = async () => {
    if (!newName.trim()) {
      message.error("Tên danh sách không được để trống");
      return;
    }

    if (newName.trim() === taskList.name) {
      setIsEditModalOpen(false);
      return;
    }

    try {
      await dispatch(updateTaskList({
        id: taskList.id,
        name: newName.trim(),
        boardId: taskList.boardId,
        order: taskList.order,
      })).unwrap();

      message.success("Cập nhật tên thành công!");
      setIsEditModalOpen(false);
    } catch (err) {
      message.error("Cập nhật tên thất bại");
      console.error(err);
    }
  };

  // Hàm xử lý xóa thật
  const handleConfirmDelete = async () => {
    try {
      console.log("Đang xóa Task List ID:", taskList.id); // Debug
      await dispatch(removeTaskList(taskList.id)).unwrap();
      message.success("Xóa danh sách thành công!");
      setIsDeleteModalOpen(false);
    } catch (err) {
      console.error("Lỗi xóa:", err);
      message.error("Xóa thất bại");
      setIsDeleteModalOpen(false);
    }
  };

  // Mở modal xóa
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  return (
    <>
      {/* Menu dropdown */}
      <div
        className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 min-w-[160px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => {
            setNewName(taskList.name);
            setIsEditModalOpen(true);
          }}
          className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-sm"
        >
          <EditOutlined />
          Sửa tên
        </button>
        <button
          onClick={handleDeleteClick}
          className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center gap-2 text-sm"
        >
          <DeleteOutlined />
          Xóa danh sách
        </button>
      </div>

      {/* Modal sửa tên */}
      <Modal
        title="Sửa tên danh sách"
        open={isEditModalOpen}
        onOk={handleUpdateName}
        onCancel={() => {
          setIsEditModalOpen(false);
          setNewName(taskList.name);
        }}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onPressEnter={handleUpdateName}
          placeholder="Nhập tên mới"
          autoFocus
        />
      </Modal>

      {/* MODAL XÓA TỰ TẠO – CHẮC CHẮN HIỆN VÀ GỌI API */}
      <Modal
        title="Xóa danh sách?"
        open={isDeleteModalOpen}
        onOk={handleConfirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        <p>
          Bạn có chắc muốn xóa danh sách <strong>"{taskList.name}"</strong>?<br />
          <span className="text-red-600">Tất cả công việc bên trong sẽ bị xóa vĩnh viễn!</span>
        </p>
      </Modal>
    </>
  );
};

export default TaskListMenu;