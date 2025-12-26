const api = "/api/users";

function addUser() {
  fetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value
    })
  }).then(() => loadUsers());
}

function loadUsers() {
  fetch(api)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("list");
      list.innerHTML = "";
      data.forEach(u => {
        list.innerHTML += `
          <li>
            ${u.name} - ${u.email}
            <button onclick="deleteUser('${u.id}')">Delete</button>
          </li>`;
      });
    });
}

function deleteUser(id) {
  fetch(api + "/" + id, { method: "DELETE" })
    .then(() => loadUsers());
}

loadUsers();

