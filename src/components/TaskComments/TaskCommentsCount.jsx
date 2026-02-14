// src/components/Task/TaskComment/TaskCommentsCount.jsx

import React from "react";
import { MessageCircleIcon } from "@/components/common/icon";
import { useSelector } from "react-redux";

const TaskCommentsCount = ({ taskId }) => {
  const comments = useSelector(
    (state) => state.taskComment.commentsByTask[taskId] || []
  );

  if (comments.length === 0) return null;

  return (
    <div className="flex items-center gap-2 text-gray-700">
      <MessageCircleIcon size={18} className="text-gray-500" />
      <span className="font-semibold text-sm">{comments.length}</span>
    </div>
  );
};

export default TaskCommentsCount;