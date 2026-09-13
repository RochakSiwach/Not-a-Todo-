import React from "react";

const AddTask = () => {

const handleDateClick = (e) => {
  e.currentTarget.showPicker();
};

  return (
    <div>
      <form action="">
        <label htmlFor="title">Title : </label>
        <input
          type="text"
          name="title"
          id="title"
          placeholder="Enter title..."
        />
        <br />
        <br />

        <label htmlFor="description">Description : </label>
        <input
          type="text"
          name="description"
          id="description"
          placeholder="Enter description..."
        />
        <br />
        <br />

        <label htmlFor="priority">Priority : </label>
        <select name="priority" id="priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
        <br />
        <br />

        <label htmlFor="category">Category : </label>
        <select name="category" id="category">
          <option value="work">Work</option>
          <option value="personal">Personal</option>
          <option value="study">Study</option>
          <option value="project">Project</option>
        </select>
        <br />
        <br />

        <label htmlFor="status">Status : </label>
        <select name="status" id="status">
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <br />
        <br />

        <label htmlFor="start-date">Start Date : </label>
        <input type="date" name="startDate" id="start-date" onClick={handleDateClick} />
        <br />
        <br />

        <label htmlFor="end-date">End Date : </label>
        <input type="date" name="endDate" id="end-date" onClick={handleDateClick}/>
        <br />
        <br />

        <label htmlFor="reminder">Reminder : </label>
        <select name="reminder" id="reminder">
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <br />
        <br />

        <input type="submit" value="Create Todo" />
      </form>
    </div>
  );
};

export default AddTask;
