import React from "react";
import { Button, Input, Popover } from "antd";
import { EditOutlined } from "@ant-design/icons";

import TaskAssignee from "../TaskAssignee/TaskAssignee";
import TaskChecklist from "../TaskChecklist/TaskChecklist";
import TaskAttachments from "../TaskAttachments/TaskAttachments";
import TaskComments from "../TaskComments/TaskComments";
import TaskDatePicker from "./TaskDatePicker";

const { TextArea } = Input;

/* ====================== LABEL ====================== */
const LABEL_OPTIONS = [
  { color: "#f87171", name: "Đỏ" },
  { color: "#fbbf24", name: "Vàng" },
  { color: "#86efac", name: "Xanh lá" },
  { color: null, name: "Không có" },
];

const TaskItemEditBody = ({
  taskItem,
  description,
  tempDescription,
  setTempDescription,
  isEditingDescription,
  setIsEditingDescription,
  setDescription,

  selectedLabels,
  setSelectedLabels,

  startDate,
  endDate,
  tempStartDate,
  tempEndDate,
  setTempStartDate,
  setTempEndDate,
  isCompleted,

  datePopoverOpen,
  setDatePopoverOpen,

  setStartDate,
  setEndDate,

  onSaveClick,
}) => {
  const currentLabel =
    LABEL_OPTIONS.find((opt) => opt.color === selectedLabels) ||
    LABEL_OPTIONS[3];

  const labelPopoverContent = (
    <div className="grid grid-cols-2 gap-3 w-40">
      {LABEL_OPTIONS.map((option) => (
        <div
          key={option.color ?? "none"}
          className={`h-12 rounded-lg cursor-pointer border-4 transition-all flex items-center justify-center text-sm font-medium ${selectedLabels === option.color
            ? "border-blue-500"
            : "border-transparent"
            } ${option.color === null ? "border-gray-300 bg-white" : ""}`}
          style={{
            backgroundColor: option.color ?? "#ffffff",
          }}
          onClick={() => setSelectedLabels(option.color)}
        >
          {option.name}
        </div>
      ))}
    </div>
  );

  return (
    <div className="grid grid-cols-12 gap-8">
      {/* LEFT */}
      <div className="col-span-8 space-y-8">
        {/* Assignee + Label */}
        <div className="flex items-center gap-8">
          <TaskAssignee taskId={taskItem.id} />

          <div className="flex items-center gap-3">
            <span className="font-medium">Nhãn</span>
            <Popover content={labelPopoverContent} trigger="click">
              <div className="flex items-center gap-2 cursor-pointer group">
                {currentLabel.color ? (
                  <div
                    className="w-24 h-8 rounded-lg"
                    style={{ backgroundColor: currentLabel.color }}
                  />
                ) : (
                  <span className="text-gray-500">Chưa có</span>
                )}
                <EditOutlined className="text-gray-500 group-hover:text-gray-700" />
              </div>
            </Popover>
          </div>
        </div>

        {/* Description */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-lg">Mô tả</h3>
            {!isEditingDescription && (
              <Button
                type="default"
                size="small"
                icon={<EditOutlined />}
                onClick={() => {
                  setTempDescription(description);
                  setIsEditingDescription(true);
                }}
              >
                Chỉnh sửa
              </Button>
            )}
          </div>

          {isEditingDescription ? (
            <>
              <TextArea
                value={tempDescription}
                onChange={(e) => setTempDescription(e.target.value)}
                rows={6}
                autoFocus
              />
              <div className="mt-3 flex gap-2">
                <Button
                  type="primary"
                  onClick={() => {
                    setDescription(tempDescription); // cập nhật state chính
                    setIsEditingDescription(false);
                  }}
                >
                  Lưu
                </Button>
                <Button
                  onClick={() => {
                    setTempDescription(description); // reset về cũ
                    setIsEditingDescription(false);
                  }}
                >
                  Hủy
                </Button>
              </div>
            </>
          ) : (
            <p className="text-gray-700 whitespace-pre-wrap min-h-8">
              {description || (
                <span className="text-gray-400 italic">Thêm mô tả...</span>
              )}
            </p>
          )}
        </section>

        {/* Dates – chỉ còn Start & End */}
        <TaskDatePicker
          startDate={startDate}
          endDate={endDate}
          tempStartDate={tempStartDate}
          tempEndDate={tempEndDate}
          setTempStartDate={setTempStartDate}
          setTempEndDate={setTempEndDate}
          isCompleted={isCompleted}
          popoverOpen={datePopoverOpen}
          setPopoverOpen={setDatePopoverOpen}
          onClear={() => {
            setTempStartDate(null);
            setTempEndDate(null);
            setDatePopoverOpen(false);
          }}
          onSave={() => {
            setStartDate(tempStartDate);
            setEndDate(tempEndDate);
            setDatePopoverOpen(false);
          }}
        />

        <TaskChecklist taskId={taskItem.id} />
        <TaskAttachments taskId={taskItem.id} />

        <div className="pt-6">
          <Button type="primary" size="large" onClick={onSaveClick}>
            Lưu thay đổi
          </Button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="col-span-4 border-l pl-6">
        <TaskComments taskId={taskItem.id} />
      </div>
    </div>
  );
};

export default TaskItemEditBody;