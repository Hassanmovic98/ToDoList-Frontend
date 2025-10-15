const API = 'http://localhost:8080/Task/createTask';

document.getElementById('createForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  const dueDate = document.getElementById('dueDate').value;

  fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description, dueDate, status : 'PENDING' })
  })

  .then(res => res.json())
  .then(data => {
    alert(`Task created with ID: ${data.id}`);
    this.reset();
  })
  .catch(err => alert('Error creating task: ' + err));
});
