import React, { useState } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useSelector } from 'react-redux';

// Sortable Task Item Component
const TaskItem = ({ task, isLocked }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id, disabled: isLocked });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={`bg-white dark:bg-gray-800 p-4 mb-3 rounded-lg shadow-md border-l-4 transition-all duration-200 ${isDragging ? 'opacity-50 shadow-2xl scale-105' : 'hover:shadow-lg'
                } ${isLocked
                    ? 'border-red-400 cursor-not-allowed opacity-60'
                    : 'border-blue-500 cursor-grab active:cursor-grabbing'
                }`}
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                        {task.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {task.description}
                    </p>
                    <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${task.type === 'ASSIGNED'
                                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200'
                                : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
                            }`}>
                            {task.type === 'ASSIGNED' ? '📌 Assigned' : '✏️ Personal'}
                        </span>
                        {isLocked && (
                            <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200">
                                🔒 Locked
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Column Component
const Column = ({ columnId, title, tasks, isTeacher }) => {
    const columnColors = {
        'TODO': 'from-red-500 to-orange-500',
        'IN_PROGRESS': 'from-yellow-500 to-amber-500',
        'DONE': 'from-green-500 to-emerald-500'
    };

    return (
        <div className="flex-1 min-w-[280px]">
            <div className={`bg-gradient-to-r ${columnColors[columnId]} p-4 rounded-t-lg shadow-lg`}>
                <h3 className="text-white font-bold text-lg flex items-center justify-between">
                    <span>{title}</span>
                    <span className="bg-white/30 px-3 py-1 rounded-full text-sm">
                        {tasks.length}
                    </span>
                </h3>
            </div>

            <div className="bg-gray-100 dark:bg-gray-900 p-4 min-h-[400px] rounded-b-lg shadow-lg">
                <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            isLocked={!isTeacher && task.type === 'ASSIGNED'}
                        />
                    ))}
                    {tasks.length === 0 && (
                        <div className="text-center py-12 text-gray-400">
                            <div className="text-4xl mb-2">📋</div>
                            <p>No tasks here</p>
                        </div>
                    )}
                </SortableContext>
            </div>
        </div>
    );
};

const TaskBoard = () => {
    const { user } = useSelector((state) => state.auth);
    const isTeacher = user && user.role === 'TEACHER';

    // Sample data - in production, this would come from RTK Query
    const [tasks, setTasks] = useState({
        'TODO': [
            { id: '1', title: 'Complete Math Assignment', description: 'Chapter 5: Derivatives', type: 'ASSIGNED' },
            { id: '2', title: 'Read Chapter 6', description: 'Integration basics', type: 'PERSONAL' },
        ],
        'IN_PROGRESS': [
            { id: '3', title: 'Physics Lab Report', description: 'Ohm\'s Law experiment', type: 'ASSIGNED' },
        ],
        'DONE': [
            { id: '4', title: 'Chemistry Quiz', description: 'Periodic table practice', type: 'PERSONAL' },
        ],
    });

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        // Find which column the active task is in
        const activeColumn = Object.keys(tasks).find((key) =>
            tasks[key].find((task) => task.id === activeId)
        );

        const activeTask = tasks[activeColumn].find((task) => task.id === activeId);

        // Check if student is trying to move a locked task
        if (!isTeacher && activeTask.type === 'ASSIGNED') {
            console.log('Cannot move assigned tasks as a student');
            return;
        }

        // Find which column the over task is in (or if over is a column)
        let overColumn = Object.keys(tasks).find((key) =>
            tasks[key].find((task) => task.id === overId)
        );

        if (!overColumn) {
            // Check if overId is a column ID itself
            overColumn = overId;
        }

        if (activeColumn === overColumn) {
            // Reordering within the same column
            const columnTasks = tasks[activeColumn];
            const oldIndex = columnTasks.findIndex((task) => task.id === activeId);
            const newIndex = columnTasks.findIndex((task) => task.id === overId);

            setTasks({
                ...tasks,
                [activeColumn]: arrayMove(columnTasks, oldIndex, newIndex),
            });
        } else {
            // Moving to a different column
            const activeColumnTasks = tasks[activeColumn].filter((task) => task.id !== activeId);
            const overColumnTasks = [...tasks[overColumn], activeTask];

            setTasks({
                ...tasks,
                [activeColumn]: activeColumnTasks,
                [overColumn]: overColumnTasks,
            });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 text-white">
                    <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                        Task Board
                    </h1>
                    <p className="text-gray-300">
                        {isTeacher
                            ? '🎓 Teacher View: Manage all tasks'
                            : '📚 Student View: Personal tasks are draggable, assigned tasks are locked'}
                    </p>
                </div>

                {/* Kanban Board */}
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex flex-col lg:flex-row gap-6 overflow-x-auto pb-4">
                        <Column
                            columnId="TODO"
                            title="📝 To Do"
                            tasks={tasks.TODO}
                            isTeacher={isTeacher}
                        />
                        <Column
                            columnId="IN_PROGRESS"
                            title="⚡ In Progress"
                            tasks={tasks.IN_PROGRESS}
                            isTeacher={isTeacher}
                        />
                        <Column
                            columnId="DONE"
                            title="✅ Done"
                            tasks={tasks.DONE}
                            isTeacher={isTeacher}
                        />
                    </div>
                </DndContext>

                {/* Info Panel */}
                <div className="mt-8 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6 text-white">
                    <h3 className="text-xl font-semibold mb-3">💡 Task Management Tips</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li>• <strong className="text-blue-300">Personal Tasks:</strong> Create and manage your own tasks freely</li>
                        <li>• <strong className="text-purple-300">Assigned Tasks:</strong> {isTeacher ? 'Assign tasks to the entire batch' : 'Read-only tasks from your teacher'}</li>
                        <li>• <strong className="text-green-300">Drag & Drop:</strong> {isTeacher ? 'Move any task between columns' : 'Move your personal tasks only'}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default TaskBoard;
