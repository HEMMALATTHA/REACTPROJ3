import React, { Component } from "react";

// Functional Component - TaskItem
function TaskItem({ taskName, isCompleted, onMarkDone }) {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <span>
        {taskName} {isCompleted ? "✅" : "❌"}
      </span>
      {!isCompleted && (
        <button
          onClick={onMarkDone}
          className="bg-blue-500 text-white px-2 py-1 rounded"
        >
          Mark as Done
        </button>
      )}
    </div>
  );
}

// Class Component - TaskList
class TaskList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [
        { id: 1, taskName: "Learn React Basics", isCompleted: false },
        { id: 2, taskName: "Build a Project", isCompleted: false },
        { id: 3, taskName: "Practice Daily", isCompleted: true },
      ],
    };
  }

  handleMarkDone = (id) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: true } : task
      ),
    }));
  };

  render() {
    return (
      <div className="max-w-md mx-auto mt-5 p-4 border rounded shadow">
        <h2 className="text-xl font-bold mb-3">Simple Task Manager</h2>
        {this.state.tasks.map((task) => (
          <TaskItem
            key={task.id}
            taskName={task.taskName}
            isCompleted={task.isCompleted}
            onMarkDone={() => this.handleMarkDone(task.id)}
          />
        ))}
      </div>
    );
  }
}

export default TaskList;
