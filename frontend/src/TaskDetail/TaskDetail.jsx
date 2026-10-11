import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./TaskDetail.css";
import { toast } from "react-toastify";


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
            credentials : "include",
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

  async function handleDeleteTodo(id) {
    try {
      const response = await fetch(
        `http://localhost:3000/api/not-a-todo/${id}`,
        {
          method: "DELETE",
          credentials : "include",
          headers: {
            "content-type": "application/json",
          }
        },
      );
      if (!response.ok) {
        throw new Error(`http error ${response.status}`);
      }

      toast.success("Todo deleted successfully");

      navigate("/view-tasks");
    } catch (error) {
      toast.error("Failed to delete todo!!");
    }
  }
  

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

            <p className="task-description">{todo.description}</p>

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
                <strong>{new Date(todo.startDate).toDateString()}</strong>
              </div>

              <div className="date-item">
                <span>📅 End Date</span>
                <strong>
                  {new Date(todo.endDate).toDateString() || "Not Set"}
                </strong>
              </div>

              <div className="date-item">
                <span>🔔 Reminder</span>
                <strong>{todo.reminder || "Not Set"}</strong>
              </div>
            </div>

            <div className="created-date" style={{display : "flex"}}>
              <p style={{  opacity: "0.55"}}>Created on: {new Date(todo.createdAt).toUTCString()}</p>
              <button className="delete-todo" onClick={()=>handleDeleteTodo(id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetail;
