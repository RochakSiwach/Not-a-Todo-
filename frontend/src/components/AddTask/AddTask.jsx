import React, { useState } from "react";
import "./AddTask.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [category, setCategory] = useState("work");
  const [status, setStatus] = useState("todo");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reminder, setReminder] = useState("daily");

  const nagivate = useNavigate()

  const handleDateClick = (e) => {
    e.currentTarget.showPicker();
  };

  const handlePostData = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/not-a-todo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          description: description,
          priority: priority,
          category: category,
          status: status,
          startDate: startDate,
          endDate: endDate,
          reminder: reminder,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log("Backend Error:", data);
        throw new Error(`http error ${response.status}`);
      }

      toast.success("Task added successfully!");

      setTitle("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setReminder("");

      nagivate("/view-tasks")
      
    } catch (error) {
      console.log(error.message);
      console.log("Backend Error:", JSON.stringify(data, null, 2));
      toast.error("Failed to create task!");
    }
  };

  return (
    <div className="control-addTask">
      <div className="task-header">
        <h1>Plan. Prioritize. Execute.</h1>
        <p>Create a task and keep everything organized in one place.</p>
      </div>
      <form className="form" onSubmit={handlePostData}>
        <label htmlFor="title">Title </label>
        <input
          type="text"
          name="title"
          id="title"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br />
        <br />

        <label htmlFor="description">Description </label>
        <input
          type="text"
          name="description"
          id="description"
          placeholder="Enter description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <div className="priority-category-status">
          <label htmlFor="priority">Priority </label>
          <select
            name="priority"
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            required
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>

          <br />
          <br />

          <label htmlFor="category">Category </label>
          <select
            name="category"
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="study">Study</option>
            <option value="project">Project</option>
          </select>

          <br />
          <br />

          <label htmlFor="status">Status </label>
          <select
            name="status"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <br />
        <br />

        <div className="date-reminder">
          <label htmlFor="start-date">Start Date </label>

          <input
            type="date"
            name="startDate"
            id="start-date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            onClick={handleDateClick}
            required
          />

          <label htmlFor="end-date">End Date </label>

          <input
            type="date"
            name="endDate"
            id="end-date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            onClick={handleDateClick}
            required
          />

          <label htmlFor="reminder">Reminder </label>

          <select
            name="reminder"
            id="reminder"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <br />
        <br />

        <input type="submit" value="Create Todo" />
      </form>

    </div>
  );
};

export default AddTask;
