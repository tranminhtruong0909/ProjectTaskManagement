// src/components/Board/BoardCalendarView.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTaskItemsByList } from '../../store/slices/taskItemSlice';
import dayjs from 'dayjs';
import { UserOutlined, PaperClipOutlined, MessageOutlined } from '@ant-design/icons';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

const BoardCalendarView = ({ boardId, taskLists = [] }) => {
  const dispatch = useDispatch();
  const allTaskItems = useSelector((state) => state.taskItem.taskItems || []);

  const [viewMode, setViewMode] = useState('week');
  const [currentDate, setCurrentDate] = useState(dayjs());

  // Lọc list còn sống
  const activeLists = useMemo(() => taskLists.filter((l) => !l.isDeleted), [taskLists]);

  // Fetch task items
  useEffect(() => {
    activeLists.forEach(({ id }) => dispatch(fetchTaskItemsByList(id)));
  }, [dispatch, activeLists]);

  // Tính các ngày hiển thị
  const displayDays = useMemo(() => {
    let start, count;

    if (viewMode === 'day') {
      start = currentDate.startOf('day');
      count = 1;
    } else if (viewMode === 'week') {
      start = currentDate.startOf('week');
      count = 7;
    } else if (viewMode === 'month') {
      const monthStart = currentDate.startOf('month');
      const monthEnd = currentDate.endOf('month');
      const daysInMonth = monthEnd.diff(monthStart, 'day') + 1;
      start = monthStart.startOf('week');
      count = Math.ceil(daysInMonth / 7) * 7;
    } else if (viewMode === 'year') {
      start = currentDate.startOf('year');
      count = 365;
    }

    return Array.from({ length: count }, (_, i) => start.add(i, 'day').format('YYYY-MM-DD'));
  }, [currentDate, viewMode]);

  // Nhóm task theo ngày (để dễ render)
  const tasksByDate = useMemo(() => {
    const map = {};
    allTaskItems
      .filter((t) => !t.isDeleted && t.startDate)
      .forEach((task) => {
        const startDate = dayjs(task.startDate);
        const endDate = task.endDate ? dayjs(task.endDate) : startDate;
        const duration = endDate.diff(startDate, 'day') + 1;

        for (let i = 0; i < duration; i++) {
          const currentDay = startDate.add(i, 'day').format('YYYY-MM-DD');
          if (!map[currentDay]) map[currentDay] = [];
          map[currentDay].push({ ...task, isMultiDay: duration > 1, isStart: i === 0, duration });
        }
      });
    return map;
  }, [allTaskItems]);

  // Chuyển trang
  const goPrev = () => {
    if (viewMode === 'day') setCurrentDate(currentDate.subtract(1, 'day'));
    else if (viewMode === 'week') setCurrentDate(currentDate.subtract(1, 'week'));
    else if (viewMode === 'month') setCurrentDate(currentDate.subtract(1, 'month'));
    else if (viewMode === 'year') setCurrentDate(currentDate.subtract(1, 'year'));
  };

  const goNext = () => {
    if (viewMode === 'day') setCurrentDate(currentDate.add(1, 'day'));
    else if (viewMode === 'week') setCurrentDate(currentDate.add(1, 'week'));
    else if (viewMode === 'month') setCurrentDate(currentDate.add(1, 'month'));
    else if (viewMode === 'year') setCurrentDate(currentDate.add(1, 'year'));
  };

  const goToday = () => setCurrentDate(dayjs());

  // Chia thành tuần cho month view
  const weeksInMonth = useMemo(() => {
    if (viewMode !== 'month') return [displayDays];
    const weeks = [];
    for (let i = 0; i < displayDays.length; i += 7) {
      weeks.push(displayDays.slice(i, i + 7));
    }
    return weeks;
  }, [displayDays, viewMode]);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between bg-white">
        <div className="flex items-center gap-6">
          <div className="flex bg-gray-100 rounded-md overflow-hidden">
            {['Day', 'Week', 'Month', 'Year'].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode.toLowerCase())}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  viewMode === mode.toLowerCase()
                    ? 'bg-white shadow text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <button onClick={goPrev} className="p-2 hover:bg-gray-100 rounded-full">
              <LeftOutlined />
            </button>
            <button onClick={goToday} className="px-3 py-1.5 text-sm font-medium hover:bg-gray-100 rounded">
              Today
            </button>
            <button onClick={goNext} className="p-2 hover:bg-gray-100 rounded-full">
              <RightOutlined />
            </button>
          </div>

          <div className="text-sm text-gray-600">
            {viewMode === 'week'
              ? `${dayjs(displayDays[0]).format('MMM D')} - ${dayjs(displayDays[displayDays.length - 1]).format('MMM D, YYYY')}`
              : viewMode === 'month'
              ? currentDate.format('MMMM YYYY')
              : currentDate.format('YYYY')}
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="flex-1 overflow-auto p-6">
        {viewMode === 'month' ? (
          <div className="space-y-8">
            {weeksInMonth.map((week, weekIdx) => (
              <div key={weekIdx} className="grid grid-cols-7 gap-4">
                {/* Header ngày */}
                {week.map((date) => (
                  <div key={date} className="text-center pb-2 border-b border-gray-200">
                    <div className="text-sm font-medium text-gray-600">
                      {dayjs(date).format('ddd')}
                    </div>
                    <div className="text-lg font-bold text-gray-900 mt-1">
                      {dayjs(date).format('D')}
                    </div>
                  </div>
                ))}

                {/* Tasks - span multi-day */}
                {week.map((date, colIdx) => {
                  const tasksToday = tasksByDate[date] || [];

                  return (
                    <div key={date} className="min-h-[300px] bg-white rounded-xl p-3 space-y-2 relative">
                      {tasksToday.map((task) => {
                        const taskStart = dayjs(task.startDate);
                        const taskEnd = task.endDate ? dayjs(task.endDate) : taskStart;
                        const durationDays = taskEnd.diff(taskStart, 'day') + 1;

                        // Chỉ render ở ngày bắt đầu, span sang các ngày sau
                        const isStartOfTask = date === taskStart.format('YYYY-MM-DD');
                        if (!isStartOfTask) return null;

                        const remainingCols = 7 - colIdx;
                        const spanCols = Math.min(durationDays, remainingCols);

                        return (
                          <div
                            key={task.id}
                            className="group relative rounded-lg p-3 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] flex flex-col gap-2"
                            style={{
                              backgroundColor: `${task.labels || '#e0f2fe'}80`,
                              borderLeft: `4px solid ${task.labels || '#3b82f6'}`,
                              gridColumn: `span ${spanCols}`,
                            }}
                          >
                            <div className="text-sm font-medium text-gray-900 truncate">
                              {task.name || 'Không có tên'}
                            </div>

                            <div className="flex items-center gap-4 text-xs text-gray-600">
                              {task.attachments?.length > 0 && (
                                <div className="flex items-center gap-1">
                                  <PaperClipOutlined />
                                  <span>{task.attachments.length}</span>
                                </div>
                              )}
                              {task.comments?.length > 0 && (
                                <div className="flex items-center gap-1">
                                  <MessageOutlined />
                                  <span>{task.comments.length}</span>
                                </div>
                              )}
                              {task.assignees?.length > 0 && (
                                <div className="flex items-center gap-1">
                                  <div className="flex -space-x-2">
                                    {task.assignees.slice(0, 3).map((a, i) => (
                                      <div
                                        key={i}
                                        className="w-5 h-5 rounded-full border border-white bg-gray-300 flex items-center justify-center text-[8px]"
                                      >
                                        {a.avatarBase64 ? (
                                          <img src={a.avatarBase64} alt="" className="w-full h-full object-cover rounded-full" />
                                        ) : (
                                          <UserOutlined />
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                  <span>{task.assignees.length}</span>
                                </div>
                              )}
                            </div>

                            <div className="absolute top-1/2 -right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="w-6 h-6 bg-white rounded-full shadow flex items-center justify-center text-gray-500 text-xs">
                                →
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          // Các view khác (không span multi-day ở đây)
          <div className={`grid gap-4 ${viewMode === 'year' ? 'grid-cols-7' : `grid-cols-${Math.min(displayDays.length, 7)}`}`}>
            {displayDays.map((date) => (
              <div key={date} className="text-center pb-2 border-b border-gray-200">
                <div className="text-sm font-medium text-gray-600">{dayjs(date).format('ddd')}</div>
                <div className="text-xl font-bold text-gray-900 mt-1">{dayjs(date).format('D')}</div>
              </div>
            ))}

            {displayDays.map((date) => (
              <div key={date} className="min-h-[500px] bg-white rounded-xl p-4 space-y-3">
                {tasksByDate[date]?.map((task) => (
                  <div
                    key={task.id}
                    className="group relative rounded-lg p-3 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] flex flex-col gap-2"
                    style={{
                      backgroundColor: `${task.labels || '#e0f2fe'}80`,
                      borderLeft: `4px solid ${task.labels || '#3b82f6'}`,
                    }}
                  >
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {task.name || 'Không có tên'}
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      {task.attachments?.length > 0 && (
                        <div className="flex items-center gap-1">
                          <PaperClipOutlined />
                          <span>{task.attachments.length}</span>
                        </div>
                      )}
                      {task.comments?.length > 0 && (
                        <div className="flex items-center gap-1">
                          <MessageOutlined />
                          <span>{task.comments.length}</span>
                        </div>
                      )}
                      {task.assignees?.length > 0 && (
                        <div className="flex items-center gap-1">
                          <div className="flex -space-x-2">
                            {task.assignees.slice(0, 3).map((a, i) => (
                              <div
                                key={i}
                                className="w-5 h-5 rounded-full border border-white bg-gray-300 flex items-center justify-center text-[8px]"
                              >
                                {a.avatarBase64 ? (
                                  <img src={a.avatarBase64} alt="" className="w-full h-full object-cover rounded-full" />
                                ) : (
                                  <UserOutlined />
                                )}
                              </div>
                            ))}
                          </div>
                          <span>{task.assignees.length}</span>
                        </div>
                      )}
                    </div>

                    <div className="absolute top-1/2 -right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-6 h-6 bg-white rounded-full shadow flex items-center justify-center text-gray-500 text-xs">
                        →
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BoardCalendarView;