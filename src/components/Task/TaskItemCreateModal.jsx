// src/components/Task/TaskItemCreateModal.jsx
import React, { useState } from 'react';
import { Modal, Input, DatePicker, message, Button } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addTaskItem } from '../../store/slices/taskItemSlice';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

// Danh sách nhãn màu cố định
const LABEL_OPTIONS = [
  { color: '#f87171', name: 'Đỏ' },
  { color: '#fbbf24', name: 'Vàng' },
  { color: '#86efac', name: 'Xanh lá' },
  { color: null, name: 'Không có nhãn' },
];

const TaskItemCreateModal = ({ open, onClose, listId }) => {
  const dispatch = useDispatch();

  // Lấy task items trong list để tính order
  const taskItemsInList = useSelector((state) => {
    if (!state.taskItem || !Array.isArray(state.taskItem.taskItems)) {
      return [];
    }
    return state.taskItem.taskItems.filter((item) => item.listId === listId);
  });

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [dueDate, setDueDate] = useState(null);
  const [labels, setLabels] = useState(null); // hex string hoặc null

  // Tính order cho task mới (luôn ở cuối danh sách)
  const maxOrder = taskItemsInList.length > 0
    ? Math.max(...taskItemsInList.map((item) => item.order ?? 0))
    : -1;
  const nextOrder = maxOrder + 1;

  const handleCreate = async () => {
    if (!name.trim()) {
      message.error('Tiêu đề không được để trống');
      return;
    }

    try {
      await dispatch(
        addTaskItem({
          name: name.trim(),
          description: description || null,
          listId,
          order: nextOrder,
          startDate: startDate ? startDate.toISOString() : null,
          endDate: endDate ? endDate.toISOString() : null,
          dueDate: dueDate ? dueDate.toISOString() : null,
          Labels: labels,
          isCompleted: false,
        })
      ).unwrap();

      message.success('Thêm công việc thành công!');

      // Reset form
      setName('');
      setDescription('');
      setStartDate(null);
      setEndDate(null);
      setDueDate(null);
      setLabels(null);

      onClose();
    } catch (err) {
      message.error('Thêm công việc thất bại');
      console.error('Error adding task item:', err);
    }
  };

  return (
    <Modal
      title="Thêm công việc mới"
      open={open}
      onOk={handleCreate}
      onCancel={onClose}
      okText="Tạo"
      cancelText="Hủy"
      okButtonProps={{ disabled: !name.trim() }}
      width={600}
      destroyOnClose
    >
      <div className="space-y-5">
        {/* Tiêu đề */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tiêu đề <span className="text-red-500">*</span>
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tiêu đề công việc"
            autoFocus
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mô tả
          </label>
          <Input.TextArea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Thêm mô tả chi tiết (tùy chọn)"
          />
        </div>

        {/* Khoảng thời gian */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Khoảng thời gian
          </label>
          <RangePicker
            style={{ width: '100%' }}
            showTime={{ format: 'HH:mm' }}
            format="DD/MM/YYYY HH:mm"
            placeholder={['Ngày bắt đầu', 'Ngày kết thúc']}
            onChange={(dates) => {
              if (dates && dates[0] && dates[1]) {
                setStartDate(dates[0]);
                setEndDate(dates[1]);
              } else {
                setStartDate(null);
                setEndDate(null);
              }
            }}
            value={[startDate, endDate]}
          />
        </div>

        {/* Ngày hết hạn */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ngày hết hạn
          </label>
          <DatePicker
            value={dueDate}
            onChange={setDueDate}
            style={{ width: '100%' }}
            format="DD/MM/YYYY"
            placeholder="Chọn ngày hết hạn"
          />
        </div>

        {/* Nhãn (Labels) - chỉ chọn từ danh sách, viền xám khi chọn */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nhãn (màu)
          </label>
          <div className="flex flex-wrap gap-3">
            {LABEL_OPTIONS.map((option) => (
              <button
                key={option.color || 'none'}
                type="button"
                onClick={() => setLabels(option.color)}
                className={`
                  w-28 h-12 rounded-md flex items-center justify-center text-sm font-medium
                  transition-all duration-200
                  ${labels === option.color 
                    ? 'ring-2 ring-offset-2 ring-gray-400 shadow-md' 
                    : 'ring-1 ring-gray-300 hover:ring-gray-400'
                  }
                `}
                style={{
                  backgroundColor: option.color || '#f3f4f6', // xám nhạt cho "Không có"
                  color: option.color ? '#ffffff' : '#6b7280',
                }}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TaskItemCreateModal;