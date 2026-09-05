"use client";

import { useState } from "react";
import DataTable from "@/components/DataTable";
import TaskFormModal from "@/components/TaskFormModal";
import { Column, Task, TaskStatus, TaskPriority } from "@/types/task";
import { mockTasks } from "@/data/tasks";

const statusColors: Record<TaskStatus, string> = {
  todo: "bg-gray-100 text-gray-800",
  "in-progress": "bg-blue-100 text-blue-800",
  review: "bg-yellow-100 text-yellow-800",
  done: "bg-green-100 text-green-800",
};

const priorityColors: Record<TaskPriority, string> = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

const columns: Column<Task>[] = [
  { key: "id", label: "ID", sortable: true },
  { key: "title", label: "Title", sortable: true },
  {
    key: "status",
    label: "Status",
    sortable: true,
    render: (value) => {
      const status = value as TaskStatus;
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[status]}`}
        >
          {status.replace("-", " ")}
        </span>
      );
    },
  },
  {
    key: "priority",
    label: "Priority",
    sortable: true,
    render: (value) => {
      const priority = value as TaskPriority;
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityColors[priority]}`}
        >
          {priority}
        </span>
      );
    },
  },
  { key: "assignee", label: "Assignee", sortable: true },
  {
    key: "dueDate",
    label: "Due Date",
    sortable: true,
    render: (value) => {
      const date = new Date(value as string);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
  },
  {
    key: "tags",
    label: "Tags",
    render: (value) => {
      const tags = value as string[];
      return (
        <div className="flex flex-wrap gap-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-purple-50 px-2 py-1 text-xs font-medium text-purple-700"
            >
              {tag}
            </span>
          ))}
        </div>
      );
    },
  },
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateTask = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black">Task Coordinator</h1>
            <p className="mt-2 text-gray-700">
              Manage and track your team&apos;s tasks with sorting and
              pagination.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Task
          </button>
        </div>
        <DataTable
          data={tasks}
          columns={columns}
          pageSize={8}
          emptyMessage="No tasks found. Create your first task to get started!"
        />
      </div>

      <TaskFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTask}
      />
    </div>
  );
}
