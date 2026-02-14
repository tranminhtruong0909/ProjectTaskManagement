// components/TaskList/TaskListHeader.jsx
import React, { useState } from 'react';
import { SwapOutlined, MoreOutlined } from '@ant-design/icons';
import TaskListMenu from './TaskListMenu';
import { useDispatch } from 'react-redux';
import { updateTaskListOrder } from '../../store/slices/taskListSlice';
import { message } from "antd";

const TaskListHeader = ({ title, taskList, taskLists, boardId }) => {
  const dispatch = useDispatch();
  const [showMenu, setShowMenu] = useState(false);

  // Tìm index hiện tại và list bên phải
  const currentIndex = taskLists.findIndex(tl => tl.id === taskList.id);
  const rightList = taskLists[currentIndex + 1];

  const handleSwap = async () => {
    if (!rightList) return;

    const updates = [
      {
        id: taskList.id,
        name: taskList.name,
        boardId: taskList.boardId,
        order: taskList.order + 1,
      },
      {
        id: rightList.id,
        name: rightList.name,
        boardId: rightList.boardId,
        order: rightList.order - 1,
      },
    ];

    try {
      await dispatch(updateTaskListOrder({ updates })).unwrap();
      message.success("Đổi chỗ thành công");
    } catch {
      message.error("Đổi chỗ thất bại");
    }
  };

  return (
    <div className="flex w-full  justify-between items-center relative">
      <h3 className="font-semibold text-xl text-gray-900">{title}</h3>
      <div className="flex gap-3">
        <SwapOutlined
          onClick={handleSwap}
          className="text-gray-600 hover:text-gray-800 cursor-pointer text-lg transition"
          title="Đổi chỗ với danh sách bên phải"
        />
        <MoreOutlined
          onClick={() => setShowMenu(!showMenu)}
          className="text-gray-600 hover:text-gray-800 cursor-pointer text-lg transition rotate-90"
        />
      </div>

      {showMenu && (
        <div onClick={(e) => e.stopPropagation()}>
          <TaskListMenu taskList={taskList} />
        </div>
      )}
    </div>
  );
};

export default TaskListHeader;