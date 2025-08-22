import React, { useState } from "react";
import { db } from "../Firebase/Firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function ClassForm() {
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleAddClass = async (e) => {
    e.preventDefault();

    if (!className || !section) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all fields.",
      });
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "classes"), {
        className,
        section,
        createdAt: Timestamp.now(),
      });

      Swal.fire({
        icon: "success",
        title: "Class Added",
        text: `Class "${className}" (Section ${section}) added successfully!`,
      }).then(() => {
        setClassName("");
        setSection("");
        navigate('/dashboard/class/classlist')
      });
    } catch (error) {
      console.error("Error adding class: ", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to add class. Please try again.",
      });
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h3>
        <u>Class Add</u>
      </h3>
      <form
        onSubmit={handleAddClass}
        style={{ display: "inline-block", width: "300px" }}
      >
        <label style={{ float: "left" }}>Class Name:</label>
        <input
          type="text"
          placeholder="Enter class name"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />

        <label style={{ float: "left" }}>Section:</label>
        <input
          type="text"
          placeholder="Enter section"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "10px",
            width: "100%",
            border: "none",
            borderRadius: "4px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          {loading ? "Adding..." : "ADD"}
        </button>
      </form>
    </div>
  );
}
