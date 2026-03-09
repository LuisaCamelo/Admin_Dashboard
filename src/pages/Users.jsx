import { useEffect, useState } from "react";
import "./Users.css";
import {
  IoPersonAddSharp,
  IoPencil,
  IoTrashBin
} from "react-icons/io5";

function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  const getUsers = async () => {
    const response = await fetch("http://localhost:3001/users");
    const data = await response.json();
    setUsers(data);
  };

  useEffect(() => {
  const fetchUsers = async () => {
    const response = await fetch("http://localhost:3001/users");
    const data = await response.json();
    setUsers(data);
  };

  fetchUsers();
}, []);

  const createUser = async () => {
    await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Name: name,
        Email: email,
      }),
    });

    resetForm();
    getUsers();
  };

  const updateUser = async () => {
    await fetch(`http://localhost:3001/users/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Name: name,
        Email: email,
      }),
    });

    resetForm();
    getUsers();
  };

  const deleteUser = async (id) => {
    await fetch(`http://localhost:3001/users/${id}`, {
      method: "DELETE",
    });

    getUsers();
  };

  

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      updateUser();
    } else {
      createUser();
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.Id);
    setName(user.Name);
    setEmail(user.Email);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setEditingId(null);
  };

  return (
    <div className="users-container">
      <main className="main-content">
        <header className="topbar">
          <h1>Gestión de Usuarios</h1>
        </header>

        <form className="user-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit">
            {editingId ? "Actualizar" : "Agregar"}
            <IoPersonAddSharp />
          </button>
        </form>

        <table className="users-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.Id}>
                <td>{user.Name}</td>
                <td>{user.Email}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(user)}
                  >
                    Editar <IoPencil />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteUser(user.Id)}
                  >
                    Eliminar <IoTrashBin />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default Users;