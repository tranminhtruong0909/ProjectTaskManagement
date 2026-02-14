// src/components/Task/TaskItemCard.jsx
import React, { useState } from 'react';
import { ClockCircleOutlined } from '@ant-design/icons';
import TaskItemEditModal from './TaskItemEditModal';
import { useDispatch } from 'react-redux';
import { removeTaskItem } from '../../store/slices/taskItemSlice';
import { message, Tooltip } from 'antd';
import { LinkIcon, PenIcon, XIcon, MessageCircleIcon } from '@/components/common/icon';

import CountUp from 'react-countup';  // ← Import mới

const TaskItemCard = ({ taskItem }) => {
  const dispatch = useDispatch();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [checked, setChecked] = useState(taskItem.isCompleted || false);

  const handleDelete = async (e) => {
    e.stopPropagation();
    try {
      await dispatch(removeTaskItem(taskItem.id)).unwrap();
      message.success('Xóa công việc thành công');
    } catch {
      message.error('Xóa thất bại');
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsEditModalOpen(true);
  };

  // Logic hiển thị ngày (endDate)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const endDate = taskItem.endDate ? new Date(taskItem.endDate) : null;
  if (endDate) endDate.setHours(0, 0, 0, 0);

  let dateStatus = null;
  if (endDate) {
    if (endDate.getTime() === today.getTime()) dateStatus = 'today';
    else if (endDate < today) dateStatus = 'overdue';
    else dateStatus = 'upcoming';
  }

  const dateBgClass = checked
    ? 'bg-green-100 text-green-700'
    : {
      today: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800',
      upcoming: 'bg-green-100 text-green-800',
    }[dateStatus || ''] || 'bg-gray-100 text-gray-600';

  const labelColor =
    taskItem.labels && typeof taskItem.labels === 'string'
      ? taskItem.labels.trim()
      : null;

  const commentCount = taskItem?.comments?.length || 0;
  const attachmentCount = taskItem?.attachments?.length || 0;

  // Kích thước avatar cố định
  const avatarSize = 26;

  // Hàm render avatar
  const renderAssigneeAvatar = (assignee, index) => {
    const name = assignee.displayName || assignee.fullName || assignee.username || 'U';
    const initial = name.charAt(0).toUpperCase();

    return (
      <Tooltip key={assignee.id || index} title={name}>
        <div
          className="relative flex-shrink-0 rounded-full overflow-hidden border-2 border-white shadow-sm"
          style={{
            width: `${avatarSize}px`,
            height: `${avatarSize}px`,
            zIndex: 10 - index,
          }}
        >
          {assignee.avatarBase64 ? (
            <img
              src={assignee.avatarBase64}
              alt={name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
              }}
            />
          ) : null}

          {(!assignee.avatarBase64 || !document.querySelector(`img[src="${assignee.avatarBase64}"]`)) && (
            <div
              className="absolute inset-0 w-full h-full flex items-center justify-center text-white font-medium text-xs bg-gray-500"
            >
              {initial}
            </div>
          )}
        </div>
      </Tooltip>
    );
  };

  const assignees = taskItem.assignees || [];
  const maxDisplay = 3;
  const displayedAssignees = assignees.slice(0, maxDisplay);
  const remaining = assignees.length - maxDisplay;

  return (
    <>
      <div
        className="relative bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-default transition-all hover:shadow-md hover:-translate-y-1 overflow-hidden"
        style={{
          borderTop: taskItem.coverColor
            ? `5px solid ${taskItem.coverColor}`
            : '5px solid transparent',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Label */}
        {labelColor && (
          <div className="absolute top-3 left-3 z-10">
            <div
              className="h-2 rounded-full shadow-sm"
              style={{
                backgroundColor: labelColor,
                width: 'calc(20% - 8px)',
                minWidth: '50px',
              }}
            />
          </div>
        )}

        {/* Nút edit/delete khi hover */}
        {isHovered && (
          <>
            <button
              onClick={handleEdit}
              className="absolute top-3 right-10 text-blue-600 hover:text-blue-700 transition z-20"
              title="Chỉnh sửa"
            >
              <PenIcon className="w-4 h-4" />
            </button>

            <button
              onClick={handleDelete}
              className="absolute top-3 right-3 text-red-600 hover:text-red-700 transition z-20"
              title="Xóa công việc"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Nội dung chính */}
        <div className="mt-2">
          <div className="flex items-center gap-3 mb-2">
            {(isHovered || checked) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setChecked(!checked);
                }}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150
                  ${checked ? 'bg-green-500 border-green-500 scale-105' : 'border-gray-400 hover:border-green-400'}`}
              >
                {checked && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            )}

            <h4 className={`font-semibold text-base ${checked ? 'line-through text-gray-400' : 'text-gray-900'}`}>
              {taskItem.name}
            </h4>
          </div>

          {/* Ngày */}
          {(taskItem.startDate || taskItem.endDate) && (
            <div className="mb-3 flex justify-start">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-medium text-xs ${dateBgClass}`}>
                <ClockCircleOutlined className="text-base" />
                <span>
                  {taskItem.startDate && new Date(taskItem.startDate).toLocaleDateString('vi-VN')}
                  {taskItem.startDate && taskItem.endDate && ' → '}
                  {taskItem.endDate && new Date(taskItem.endDate).toLocaleDateString('vi-VN')}
                </span>
              </div>
            </div>
          )}

          {/* Dòng dưới: attachments + comment + assignees */}
          <div className="flex items-center justify-between text-xs mt-4">
            <div className="flex items-center gap-4">
              {/* Attachments với CountUp */}
              <div className="flex items-center gap-2">
                <LinkIcon className="text-gray-500 text-lg" />
                <CountUp
                  start={0}
                  end={attachmentCount}
                  duration={2.0}
                  delay={0.2}
                  separator=""
                  decimals={0}
                  easingFn={(t, b, c, d) => {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t * t + b;
                    t -= 2;
                    return c / 2 * (t * t * t + 2) + b;
                  }}
                  className={`font-semibold text-sm ${attachmentCount > 0 ? 'text-gray-900' : 'text-gray-700'
                    }`}  // ← Đổi thành text-gray-900 (xám đậm) khi có data
                />
              </div>

              {/* Comments */}
              <div className="flex items-center gap-2">
                <MessageCircleIcon className="text-gray-500 text-base" />
                <CountUp
                  start={0}
                  end={commentCount}
                  duration={2.0}
                  delay={0.2}
                  separator=""
                  decimals={0}
                  easingFn={(t, b, c, d) => {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t * t + b;
                    t -= 2;
                    return c / 2 * (t * t * t + 2) + b;
                  }}
                  className={`font-semibold text-sm ${commentCount > 0 ? 'text-gray-900' : 'text-gray-700'
                    }`}  // ← Tương tự cho comments
                />
              </div>

            </div>


            {/* Assignees */}
            {assignees.length > 0 && (
              <div className="flex justify-end">
                <div className="flex -space-x-2">
                  {displayedAssignees.map(renderAssigneeAvatar)}

                  {remaining > 0 && (
                    <Tooltip title={`+${remaining} người khác`}>
                      <div
                        className={`w-[${avatarSize}px] h-[${avatarSize}px] rounded-full flex items-center justify-center text-white font-medium text-[10px] bg-gray-500 border-2 border-white shadow-sm`}
                      >
                        +{remaining}
                      </div>
                    </Tooltip>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <TaskItemEditModal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        taskItem={taskItem}
      />
    </>
  );
};

export default TaskItemCard;