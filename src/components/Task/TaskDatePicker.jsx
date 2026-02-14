import React from "react";
import { Button, Popover } from "antd";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const TaskDatePicker = ({
  startDate,
  endDate,
  tempStartDate,
  tempEndDate,
  setTempStartDate,
  setTempEndDate,
  isCompleted,
  popoverOpen,
  setPopoverOpen,
  onSave,
  onClear,
}) => {
  const formatDateRange = () => {
    if (!startDate && !endDate) return "Chưa có ngày";

    const format = (d) =>
      `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1)
        .toString()
        .padStart(2, "0")}/${d.getFullYear()}`;

    const formatTime = (d) =>
      `${d.getHours().toString().padStart(2, "0")}:${d
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;

    const startStr = startDate ? format(startDate) : "";
    const endStr = endDate
      ? `${format(endDate)} ${formatTime(endDate)}`
      : "";

    return startStr && endStr
      ? `${startStr} → ${endStr}`
      : startStr || endStr;
  };

  const Panel = () => (
    <div className="w-80 p-4 bg-white rounded-lg space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-lg">Ngày</h4>
        <Button type="text" size="small" onClick={() => setPopoverOpen(false)}>
          ×
        </Button>
      </div>

      <div>
        <div className="text-sm text-gray-600 mb-1">Ngày bắt đầu</div>
        <DatePicker
          selected={tempStartDate}
          onChange={(date) => setTempStartDate(date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="Chọn ngày"
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <div className="text-sm text-gray-600 mb-1">Ngày kết thúc (có giờ)</div>
        <DatePicker
          selected={tempEndDate}
          onChange={(date) => setTempEndDate(date)}
          showTimeSelect
          timeIntervals={15}
          dateFormat="dd/MM/yyyy HH:mm"
          placeholderText="Chọn ngày & giờ"
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button onClick={onClear}>Gỡ bỏ</Button>
        <Button type="primary" onClick={onSave}>
          Lưu
        </Button>
      </div>
    </div>
  );

  return (
    <section>
      <h3 className="font-semibold text-lg mb-3">Ngày</h3>
      <Popover
        content={<Panel />}
        trigger="click"
        placement="rightTop"
        open={popoverOpen}
        onOpenChange={setPopoverOpen}
        overlayStyle={{ zIndex: 1050 }}
      >
        <div className="cursor-pointer hover:bg-gray-100 px-4 py-3 -ml-4 rounded inline-block">
          <span className="text-gray-800 font-medium">
            {formatDateRange()}
          </span>
          {isCompleted && (
            <span className="ml-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              Hoàn tất
            </span>
          )}
        </div>
      </Popover>
    </section>
  );
};

export default TaskDatePicker;