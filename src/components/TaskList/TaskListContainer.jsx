// src/components/TaskList/TaskListContainer.jsx
import React, { useState, useEffect } from "react";
import TaskListHeader from "./TaskListHeader";
import TaskItemCard from "../Task/TaskItemCard";
import TaskItemCreateModal from "../Task/TaskItemCreateModal";
import { useSortable } from "@dnd-kit/sortable";
// Imports dnd-kit
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { useDispatch, useSelector } from "react-redux";
import {
  reorderTaskItemsLocally,
  updateTaskItemAction,
  fetchTaskItemsByList,
} from "../../store/slices/taskItemSlice";
import { Spin } from "antd";

const SortableTaskItemCard = ({ taskItem }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: taskItem.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskItemCard taskItem={taskItem} />
    </div>
  );
};

const TaskListContainer = ({
  title,
  taskList,
  taskLists,
  boardId,
}) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const dispatch = useDispatch();

  // Lấy task items và trạng thái loading từ Redux
  const { taskItems, loading: loadingItems } = useSelector((state) => state.taskItem);

  // Lọc và sắp xếp tasks chỉ của list hiện tại
  const tasks = taskItems
    .filter((t) => t.listId === taskList.id && !t.isDeleted)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const hasTasks = tasks.length > 0;

  // Fetch tasks của list này khi component mount hoặc taskList.id thay đổi
  useEffect(() => {
    if (taskList?.id) {
      dispatch(fetchTaskItemsByList(taskList.id));
    }
  }, [dispatch, taskList?.id]);

  // === CẤU HÌNH SENSOR: CHỈ KÉO SAU KHI GIỮ CHUỘT 500ms ===
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 500,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = tasks.findIndex((t) => t.id === active.id);
    const newIndex = tasks.findIndex((t) => t.id === over.id);
    const newTasksOrder = arrayMove(tasks, oldIndex, newIndex);

    // Cập nhật local ngay lập tức
    dispatch(
      reorderTaskItemsLocally({
        listId: taskList.id,
        orderedTasks: newTasksOrder,
      })
    );

    // Cập nhật server (chỉ gửi những task có order thay đổi)
    newTasksOrder.forEach(async (task, index) => {
      const newOrder = index + 1;

      if (task.order === newOrder) return;

      try {
        await dispatch(
          updateTaskItemAction({
            id: task.id,
            updates: {
              name: task.name,
              description: task.description || "",
              dueDate: task.dueDate || null,
              startDate: task.startDate || null,
              coverColor: task.coverColor || null,
              labels: task.labels || null,
              isCompleted: task.isCompleted || false,
              listId: task.listId || taskList.id,
              order: newOrder,
            },
          })
        ).unwrap();
      } catch (err) {
        console.error(`Lỗi cập nhật order task ${task.id}:`, err);
      }
    });
  };

  const AddFirstTaskBox = ({ text }) => (
    <div
      onClick={() => setIsCreateModalOpen(true)}
      className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-4 flex items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition group"
    >
      <span className="text-sm font-medium text-gray-400 group-hover:text-blue-700">
        {text}
      </span>
    </div>
  );

  const AddTaskBox = ({ text }) => (
    <div
      onClick={() => setIsCreateModalOpen(true)}
      className="rounded-xl p-4 flex items-center justify-center cursor-pointer transition group"
    >
      <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">
        {text}
      </span>
    </div>
  );

  return (
    <div className="min-w-[300px] flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 flex justify-between items-center shrink-0 rounded-t-lg">
        <TaskListHeader
          title={title}
          taskList={taskList}
          taskLists={taskLists}
          boardId={boardId}
        />
      </div>

      {/* Danh sách task - giới hạn chiều cao + scroll */}
      <div className="bg-gray-50 rounded-lg shadow-lg border border-gray-200 flex flex-col mt-2">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="max-h-96 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
              {loadingItems ? (
                <div className="flex justify-center items-center h-32">
                  <Spin tip="Đang tải công việc..." />
                </div>
              ) : (
                <>
                  {tasks.map((taskItem) => (
                    <SortableTaskItemCard
                      key={taskItem.id}
                      taskItem={taskItem}
                    />
                  ))}

                  {!hasTasks && <AddFirstTaskBox text="+ Thêm công việc đầu tiên" />}
                </>
              )}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {/* Nút thêm task */}
      {hasTasks && (
        <div className="mt-2 px-2">
          <AddTaskBox text="+ Thêm công việc" />
        </div>
      )}

      {/* Modal tạo task */}
      <TaskItemCreateModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        listId={taskList.id}
      />
    </div>
  );
};

export default TaskListContainer;