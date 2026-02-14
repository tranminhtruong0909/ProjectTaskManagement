// src/components/Board/DragOverlayContent.jsx
import React from 'react';
import TaskListContainer from '../TaskList/TaskListContainer';

const DragOverlayContent = ({ activeId, currentTaskLists }) => {
  const taskList = currentTaskLists.find((tl) => tl.id === activeId);
  if (!taskList) return null;

  return (
    <div className="opacity-70 scale-95 pointer-events-none">
      <TaskListContainer
        title={taskList.name}
        status={`overlay-${taskList.id}`}
        tasks={[]}
        onAddTask={() => {}}
        taskList={taskList}
        taskLists={currentTaskLists}
        boardId={taskList.boardId}
      />
    </div>
  );
};

export default DragOverlayContent;