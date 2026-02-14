import React from "react";
import { Button, Progress } from "antd";

const TaskChecklist = ({ taskId }) => {
  return (
    <section>
      <h3 className="font-semibold text-lg mb-4">Việc cần làm</h3>
      <Progress percent={0} className="mb-4" />
      <Button type="dashed" block>
        + Thêm một mục
      </Button>
      <div className="mt-4 text-center text-gray-500 bg-gray-50 py-8 rounded">
        Chưa có mục nào
      </div>
    </section>
  );
};

export default TaskChecklist;
