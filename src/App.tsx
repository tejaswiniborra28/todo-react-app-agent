import { useState } from 'react';
import { TaskProvider, useTask } from './context/TaskContext';
import TaskList from './components/TaskList/TaskList';
import AddTaskForm from './components/AddTaskForm/AddTaskForm';
import EditTaskForm from './components/EditTaskForm/EditTaskForm';
import type { NewTask, UpdateTaskPayload } from './types/Task';
import './App.css';
import Filter from "./components/customhooks/Filter"
import Todo from "./TodoApp/Todo";
import TableComponent from "./components/Table/TableComponent";

import QueryExample from './components/QueryPrep/QueryExample';
import MutationExample from './components/QueryPrep/MutationExample';
import InfiniteScroll from './components/QueryPrep/InfiniteScroll';
/**
 * TaskContainer Component
 * Main container for task management features
 * Handles showing add task form and delete confirmation dialogs
 */
const TaskContainer = () => {
  const { tasks, addTask, updateTask, toggleComplete, deleteTask } = useTask();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null);

  const handleEditTask = (taskId: string) => {
    setEditingTaskId(taskId);
  };

  const handleDeleteTask = (taskId: string) => {
    setDeleteTaskId(taskId);
  };

  const handleConfirmDelete = () => {
    if (deleteTaskId) {
      deleteTask(deleteTaskId);
      setDeleteTaskId(null);
    }
  };

  const handleAddTaskClick = () => {
    setShowAddForm(true);
  };

  const handleTaskAdded = (newTask: NewTask) => {
    addTask(newTask);
    setShowAddForm(false);
  };

  const handleTaskUpdated = (updates: UpdateTaskPayload) => {
    if (editingTaskId) {
      updateTask(editingTaskId, updates);
      setEditingTaskId(null);
    }
  };

  return (
    <main className="app-main">
      <TaskList
        tasks={tasks}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
        onToggleComplete={toggleComplete}
        onAddTaskClick={handleAddTaskClick}
      />

      {/* Delete Confirmation Dialog (Placeholder) */}
      {deleteTaskId && (
        <div className="modal-overlay">
          <div className="modal" role="alertdialog" aria-labelledby="delete-modal-heading">
            <h2 id="delete-modal-heading">Delete Task?</h2>
            <p>Are you sure you want to delete this task? This action cannot be undone.</p>
            <div className="modal-actions">
              <button onClick={() => setDeleteTaskId(null)} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleConfirmDelete} className="btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Form Modal */}
      {editingTaskId && (() => {
        const editingTask = tasks.find((task) => task.id === editingTaskId);
        return editingTask ? (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Edit Task</h2>
                <button
                  className="modal-close"
                  onClick={() => setEditingTaskId(null)}
                  aria-label="Close dialog"
                >
                  ×
                </button>
              </div>
              <EditTaskForm
                task={editingTask}
                onTaskUpdated={handleTaskUpdated}
                onCancel={() => setEditingTaskId(null)}
              />
            </div>
          </div>
        ) : null;
      })()}

      {/* Add Task Form Modal */}
      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Add New Task</h2>
              <button
                className="modal-close"
                onClick={() => setShowAddForm(false)}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>
            <AddTaskForm
              onTaskAdded={handleTaskAdded}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        </div>
      )}
    </main>
  );
};

/**
 * App Component
 * Root component with TaskProvider wrapper
 */
function App() {
  return (
    <TaskProvider>
      <div className="app">
        {/* <header className="app-header">
          {/* <h1>📝 Todo Task Manager</h1>
          <p>Organize your tasks and track your progress</p> */}
        {/* </header> */}
                  {/* <QueryExample /> */}
                  {/* <MutationExample /> */}
                  {/* <InfiniteScroll /> */}
                  {/* <Todo /> */}
                  {/* <Filter /> */}
<Todo />
        {/* <TaskContainer /> */}
      </div>
    </TaskProvider>
  );
}

export default App;
