import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./TaskDetail.css";

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function handleTodoById() {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(
          `http://localhost:3000/api/not-a-todo/${id}`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP ERROR ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

        setTodo(data.data);
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.log(error.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    handleTodoById();

    return () => {
      controller.abort();
    };
  }, [id]);

  function handlePreviousTodo() {}

  return (
    <div>
      <h1 className="detail-heading">Task Overview</h1>

      <div className="detail-header">
        <button
          onClick={() => {
            navigate(-1);
          }}
        >
          Back to Tasks
        </button>
        <p>Task Id : {todo._id}</p>
      </div>

      {/* <div className="detail-content">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div>
            <h2>{todo.title}</h2>
            <p>{todo.description}</p>
            <p>{todo.priority}</p>
            <p>{todo.category}</p>
            <p>{todo.startDate}</p>
            <p>{todo.endDate}</p>
            <p>{todo.reminder}</p>
            <p>{todo.createdAt}</p>

            <div>
              <button onClick={handlePreviousTodo}>Previous</button>
              <button>Next</button>
            </div>
          </div>
        )}
      </div> */}


<div className="detail-content">

  {loading ? (
    <p>Loading...</p>
  ) : error ? (
    <p>Something went wrong while loading the task.</p>
  ) : (
    <div className="task-card">

      <div className="priority-label">
        {todo.priority?.toUpperCase()} PRIORITY
      </div>

      <h2>{todo.title}</h2>

      <div className="task-divider"></div>

      <p className="task-description">
        {todo.description}
      </p>

      <div className="task-meta">

        <div className="meta-box">
          <span>Priority</span>
          <strong>{todo.priority?.toUpperCase()}</strong>
        </div>

        <div className="meta-box">
          <span>Category</span>
          <strong>{todo.category?.toUpperCase()}</strong>
        </div>

        <div className="meta-box">
          <span>Status</span>
          <strong>{todo.status?.toUpperCase()}</strong>
        </div>

      </div>

      <div className="task-dates">

        <div className="date-item">
          <span>📅 Start Date</span>
          <strong>{todo.startDate}</strong>
        </div>

        <div className="date-item">
          <span>📅 End Date</span>
          <strong>{todo.endDate || "Not Set"}</strong>
        </div>

        <div className="date-item">
          <span>🔔 Reminder</span>
          <strong>{todo.reminder || "Not Set"}</strong>
        </div>

      </div>

      <div className="created-date">
        Created on: {todo.createdAt}
      </div>

    </div>
  )}

</div>
    </div>
  );
};

export default TaskDetail;
