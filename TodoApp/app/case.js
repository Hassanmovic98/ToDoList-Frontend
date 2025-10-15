 document.querySelector("header button").addEventListener("click", () => {
    alert("Closing the task form...");
  });

  document.querySelector(".cancel-btn").addEventListener("click", () => {
    const confirmCancel = confirm("Are you sure you want to cancel? Unsaved changes will be lost.");
    if (confirmCancel) {
      document.getElementById("task-title").value = "";
      document.getElementById("task-description").value = "";
      document.getElementById("due-date").value = "";
      document.getElementById("medium").checked = true;
    }
  });

  document.querySelector(".save-btn").addEventListener("click", () => {
    const title = document.getElementById("task-title").value.trim();
    const description = document.getElementById("task-description").value.trim();
    const dueDate = document.getElementById("due-date").value;
    const priority = document.querySelector("input[name='priority']:checked").value;

    if (!title) {
      alert("Please enter a task title.");
      return;
    }

    const taskData = {
      title,
      description,
      dueDate,
      priority
    };

    console.log("Saving task:", taskData);
    alert("Task saved successfully!");

    document.getElementById("task-title").value = "";
    document.getElementById("task-description").value = "";
    document.getElementById("due-date").value = "";
    document.getElementById("medium").checked = true;
  });

