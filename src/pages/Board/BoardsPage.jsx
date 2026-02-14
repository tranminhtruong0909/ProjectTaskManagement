// src/pages/BoardsPage.jsx
import React, { useEffect, useRef, useState } from "react"; // ← thêm useState
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Spin } from "antd";

import { fetchBoardsByWorkspace } from "../../store/slices/boardSlice";
import { fetchBoardMembersByBoard } from "../../store/slices/boardMemberSlice";
import { fetchAllUsers } from "../../store/slices/userSlice";
import {
  fetchTaskListsByBoard,
  reorderTaskListsLocally,
  updateTaskListOrder,
} from "../../store/slices/taskListSlice";

import BoardHeader from "../../components/Board/BoardHeader";
import SortableTaskList from "../../components/TaskList/SortableTaskList";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Prism } from "@/components/common/background";

import { Footer, Header } from "../../components/common/Layout";

// Placeholder component cho Calendar (tạo file này sau)
import BoardCalendarView from "../../components/Board/BoardCalendarView";

const BoardsPage = () => {
  const { id: boardId } = useParams();
  const dispatch = useDispatch();

  // Thêm state để toggle view
  const [viewMode, setViewMode] = useState("kanban"); // "kanban" | "calendar"

  // Redux state - giữ nguyên
  const { boards, loading: loadingBoards } = useSelector((state) => state.board);
  const { boardMembers, loading: loadingMembers } = useSelector((state) => state.boardMember);
  const { users, loading: loadingUsers } = useSelector((state) => state.user);
  const { taskLists: allTaskLists, loading: loadingTaskLists } = useSelector((state) => state.taskList);

  const { workspaces } = useSelector((state) => state.workspace);
  const currentWorkspace = workspaces?.[0];

  const currentBoard = boards.find((b) => b.id === Number(boardId));

  const currentTaskLists = allTaskLists
    .filter((tl) => !tl.isDeleted)
    .sort((a, b) => a.order - b.order);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 10 } }),
    useSensor(KeyboardSensor)
  );

  // Scroll ngang - giữ nguyên
  const scrollContainerRef = useRef(null);
  const isScrolling = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const handleMouseDown = (e) => {
    if (e.target.closest("button, input, a, [role='dialog']")) return;
    isScrolling.current = true;
    startX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeftStart.current = scrollContainerRef.current.scrollLeft;
    scrollContainerRef.current.style.cursor = "grabbing";
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isScrolling.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isScrolling.current = false;
    scrollContainerRef.current.style.cursor = "grab";
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = currentTaskLists.findIndex((tl) => tl.id === active.id);
    const newIndex = currentTaskLists.findIndex((tl) => tl.id === over.id);

    const reorderedLists = arrayMove(currentTaskLists, oldIndex, newIndex);

    dispatch(reorderTaskListsLocally(reorderedLists));

    const updates = reorderedLists.map((tl, index) => ({
      id: tl.id,
      name: tl.name,
      boardId: tl.boardId,
      order: index,
    }));

    dispatch(updateTaskListOrder({ updates }));
  };

  useEffect(() => {
    if (currentWorkspace?.id) {
      dispatch(fetchBoardsByWorkspace(currentWorkspace.id));
    }
    dispatch(fetchTaskListsByBoard(Number(boardId)));
    dispatch(fetchBoardMembersByBoard(Number(boardId)));
    dispatch(fetchAllUsers());
  }, [dispatch, boardId, currentWorkspace?.id]);

  if (!currentBoard) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-red-500">Không tìm thấy board</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      <Header />
      <Prism animationType="rotate" style={{ maxHeight: 'calc(50vh - 180px)' }} timeScale={0.5} height={3.5} baseWidth={5.5} scale={3.6} hueShift={0} colorFrequency={1} noise={0} glow={1} className="flex-1 overflow-hidden" >
        <div className="flex-1 p-5 overflow-hidden">
          {/* Truyền thêm viewMode và onViewChange */}
          <BoardHeader 
            boardName={currentBoard.name} 
            boardId={Number(boardId)} 
            viewMode={viewMode}
            onViewChange={setViewMode}
          />

          {viewMode === "kanban" ? (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={currentTaskLists.map((tl) => tl.id)} strategy={horizontalListSortingStrategy}>
                <div
                  ref={scrollContainerRef}
                  className="flex gap-6 h-full overflow-x-auto pb-20 pt-1 px-4"
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUpOrLeave}
                  onMouseLeave={handleMouseUpOrLeave}
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  {currentTaskLists.map((taskList) => {
                    return (
                      <SortableTaskList
                        key={taskList.id}
                        taskList={taskList}
                        currentTaskLists={currentTaskLists}
                        boardId={Number(boardId)}
                      />
                    );
                  })}
                </div>
              </SortableContext>

              <DragOverlay>
                {(active) => {
                  if (!active) return null;
                  const activeList = currentTaskLists.find((tl) => tl.id === active.id);
                  if (!activeList) return null;

                  return (
                    <div className="opacity-70 scale-95">
                      <div className="bg-gray-50 rounded-lg min-w-[300px] shadow-lg p-4">
                        <div className="font-bold text-lg">{activeList.name}</div>
                      </div>
                    </div>
                  );
                }}
              </DragOverlay>
            </DndContext>
          ) : (
            // Chế độ Calendar - hiện tại dùng placeholder
            <BoardCalendarView boardId={Number(boardId)} boardName={currentBoard.name} taskLists={currentTaskLists} />
          )}
        </div>
      </Prism>
      <Footer />

      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default BoardsPage;