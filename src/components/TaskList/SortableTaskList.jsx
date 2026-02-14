// src/components/TaskList/SortableTaskList.jsx
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TaskListContainer from './TaskListContainer';

const SortableTaskList = ({ taskList, currentTaskLists, boardId, tasks = [] }) => { // ← Thêm tasks
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: taskList.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskListContainer
        title={taskList.name}
        status={`tasklist-${taskList.id}`}
        tasks={tasks} 
        taskList={taskList}
        taskLists={currentTaskLists}
        boardId={boardId}
      />
    </div>
  );
};

export default SortableTaskList;