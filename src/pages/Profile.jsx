import { useState } from "react";

export default function Profile() {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const [user, setUser] =
    useState(currentUser);

  const saveProfile = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.id === user.id ? user : u
    );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    alert("Profile Updated");
  };

  const uploadImage = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onloadend = () => {
      setUser({
        ...user,
        image: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="card">
      <h2>👤 My Profile</h2>

      <br />

      <div style={{ textAlign: "center" }}>
        <img
          src={
            user.image ||
            "https://via.placeholder.com/120"
          }
          alt=""
          className="profile-img"
        />

        <input
          type="file"
          onChange={uploadImage}
        />
      </div>

      <input
        value={user.name}
        onChange={(e) =>
          setUser({
            ...user,
            name: e.target.value,
          })
        }
      />

      <input
        value={user.email}
        onChange={(e) =>
          setUser({
            ...user,
            email: e.target.value,
          })
        }
      />

      <input
        value={user.department}
        onChange={(e) =>
          setUser({
            ...user,
            department: e.target.value,
          })
        }
      />

      <input
        value={user.year}
        onChange={(e) =>
          setUser({
            ...user,
            year: e.target.value,
          })
        }
      />

      <button onClick={saveProfile}>
        Save Profile
      </button>
    </div>
  );
}