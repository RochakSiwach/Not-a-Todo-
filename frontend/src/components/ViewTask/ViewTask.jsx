import React, { useEffect, useState } from "react";
import "./ViewTask.css";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import NoTask from "../NoTask/NoTask";

const ViewTask = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    async function handleAllTodos() {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:3000/api/not-a-todo/", {
          signal: controller.signal,
          credentials : "include",
        });

        if (!response.ok) {
          throw new Error(`Http Error ${response.status}`);
        }

        const data = await response.json();

        setTodos(data.data);
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.log(error.message);
      } finally {
        setLoading(false);
      }
    }
    handleAllTodos();

    return () => {
      controller.abort();
    };
  }, []);

  async function handleDeleteTodo(id) {
    try {
      const response = await fetch(
        `http://localhost:3000/api/not-a-todo/${id}`,
        {
          method: "DELETE",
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
      <h1 className="todos-header">Your Task Workspace </h1>

      <div className="todos-content">
        {loading ? (
          <p>Loading...</p>
        ) : todos.length === 0 ? (
          <NoTask />
        ) : (
          todos.map((data) => {
            return (
              <motion.div
                drag
                whileDrag={{ scale: 1.1 }}
                dragConstraints={{
                  top: -75,
                  bottom: 400,
                  left: -100,
                  right: 700,
                }}
                key={data._id}
                className="todos"
              >
                <div style={{ position: "relative", width: "100%" }}>
                  <h4 className="todo-heading" style={{ margin: 0 }}>
                    {data.title}
                  </h4>

                  <button onClick={()=>handleDeleteTodo(data._id)}><FaTrash color="red" size={24} className="bin" /></button> 
                </div>

                <p className="todo-description">{data.description}</p>
                <div className="todo-status-and-details">
                  <p className="todo-status">{data.status}</p>
                  <button onClick={() => navigate(`/view-tasks/${data._id}`)}>
                    Check Details
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ViewTask;
