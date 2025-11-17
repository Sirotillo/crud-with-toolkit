import { useSelector, useDispatch } from "react-redux";
import { addUser, removeUser, updateUser } from "./store/reducer/user-reducer";
import { useForm } from "react-hook-form";
import { nanoid } from "@reduxjs/toolkit";
import "./App.css";

function App() {
  const { count, userList } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const { handleSubmit, reset, register } = useForm();

  const handler = (data) => {
    dispatch(addUser({ ...data, id: nanoid() }));
    reset();
  };

  const handleDelete = (id) => {
    dispatch(removeUser(id));
  };

  const handleUpdate = (item) => {
    const newUser = prompt("Enter username: ", item.userName);
    if (newUser) {
      dispatch(updateUser({ ...item, userName: newUser }));
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">User Management</h1>
        <div className="user-count">Total Users: {count}</div>
      </header>

      <main className="app-main">
        <section className="user-form-section">
          <h2 className="section-title">Add New User</h2>
          <form onSubmit={handleSubmit(handler)} className="user-form">
            <input
              type="text"
              {...register("userName")}
              placeholder="Enter username"
              className="form-input"
              required
            />
            <button type="submit" className="submit-btn">
              Add User
            </button>
          </form>
        </section>

        <section className="user-list-section">
          <h2 className="section-title">User List</h2>
          {userList.length === 0 ? (
            <div className="empty-state">
              <p>No users yet. Add your first user above!</p>
            </div>
          ) : (
            <div className="user-list">
              {userList.map((item) => (
                <div key={item.id} className="user-card">
                  <div className="user-info">
                    <h3 className="user-name">{item.userName}</h3>
                    <span className="user-id">ID: {item.id}</span>
                  </div>
                  <div className="user-actions">
                    <button
                      onClick={() => handleUpdate(item)}
                      className="update-btn"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="delete-btn"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
