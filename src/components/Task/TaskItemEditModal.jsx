import React, { useState, useEffect, useRef } from "react";
import { Modal, Input, Button, message } from "antd";
import { useDispatch } from "react-redux";

import {
  updateTaskItemAction,
  fetchTaskItems,
} from "../../store/slices/taskItemSlice";

import TaskItemEditBody from "./TaskItemEditBody";

const TaskItemEditModal = ({ open, onClose, taskItem }) => {
  const dispatch = useDispatch();
  const nameInputRef = useRef(null);

  /* STATE */
  const [name, setName] = useState(taskItem.name || "");
  const [isEditingName, setIsEditingName] = useState(false);

  const [description, setDescription] = useState(taskItem.description || "");
  const [tempDescription, setTempDescription] = useState(description);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [selectedListId, setSelectedListId] = useState(taskItem.listId);

  const [startDate, setStartDate] = useState(
    taskItem.startDate ? new Date(taskItem.startDate) : null
  );
  const [endDate, setEndDate] = useState(
    taskItem.endDate ? new Date(taskItem.endDate) : null
  );

  const [tempStartDate, setTempStartDate] = useState(startDate);
  const [tempEndDate, setTempEndDate] = useState(endDate);

  const [isCompleted, setIsCompleted] = useState(taskItem.isCompleted || false);

  const [selectedLabels, setSelectedLabels] = useState(
    taskItem.Labels || null
  );

  const [datePopoverOpen, setDatePopoverOpen] = useState(false);

  /* EFFECT */
  useEffect(() => {
    if (isEditingName && nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, [isEditingName]);

  /* SAVE */
  const handleSave = async () => {
    if (!name.trim()) {
      message.error("Tiêu đề không được để trống");
      return;
    }

    const updates = {
      name: name.trim(),
      description: description || null,
      startDate: startDate ? startDate.toISOString() : null,
      endDate: endDate ? endDate.toISOString() : null,
      Labels: selectedLabels,
      isCompleted,
      listId: selectedListId,
    };

    try {
      await dispatch(
        updateTaskItemAction({ id: taskItem.id, updates })
      ).unwrap();

      await dispatch(fetchTaskItems()).unwrap();

      message.success("Cập nhật thành công");
      onClose();
    } catch (err) {
      message.error("Cập nhật thất bại");
    }
  };

  /* RENDER */
  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={1000}
      closeIcon={null}
      styles={{ body: { padding: 32 } }}
    >
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => setIsCompleted((prev) => !prev)}
          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-150
            ${
              isCompleted
                ? "bg-green-500 border-green-500 scale-105"
                : "border-gray-400 hover:border-green-400"
            }`}
        >
          {isCompleted && (
            <span className="text-white text-sm font-bold">✓</span>
          )}
        </button>

        {!isEditingName ? (
          <h2
            className={`text-2xl font-bold cursor-pointer hover:bg-gray-100 px-3 py-2 rounded inline-block ${
              isCompleted ? "line-through text-gray-400" : ""
            }`}
            onClick={() => setIsEditingName(true)}
          >
            {name || "Nhập tiêu đề công việc..."}
          </h2>
        ) : (
          <Input
            ref={nameInputRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setIsEditingName(false)}
            onPressEnter={() => setIsEditingName(false)}
            className="text-2xl font-bold"
          />
        )}
      </div>

      {/* Body */}
      <TaskItemEditBody
        taskItem={taskItem}
        description={description}
        tempDescription={tempDescription}
        setTempDescription={setTempDescription}
        isEditingDescription={isEditingDescription}
        setIsEditingDescription={setIsEditingDescription}
        selectedLabels={selectedLabels}
        setSelectedLabels={setSelectedLabels}
        startDate={startDate}
        endDate={endDate}
        tempStartDate={tempStartDate}
        tempEndDate={tempEndDate}
        setTempStartDate={setTempStartDate}
        setTempEndDate={setTempEndDate}
        isCompleted={isCompleted}
        datePopoverOpen={datePopoverOpen}
        setDatePopoverOpen={setDatePopoverOpen}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        onSaveClick={handleSave}
        setDescription={setDescription}
        
      />
    </Modal>
  );
};

export default TaskItemEditModal;