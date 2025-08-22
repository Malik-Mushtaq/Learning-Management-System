import React, { useState, useEffect } from "react";
import { db } from "../Firebase/Firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function EditSubject() {
  const { id } = useParams(); // Subject document ID from URL
  const navigate = useNavigate();

  const [subjectName, setSubjectName] = useState("");
  const [className, setClassName] = useState("");
  const [group, setGroup] = useState("");

  // Load existing data
  useEffect(() => {
    const fetchData = async () => {
      const docRef = doc(db, "Subjects", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSubjectName(data.subjectName);
        setClassName(data.className);
        setGroup(data.group);
      } else {
        Swal.fire({
          icon: "error",
          title: "Not Found",
          text: "Subject not found!",
        }).then(() => {
          navigate("/dashboard/subject/subjlist");
        });
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!subjectName || !className || !group) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill in all fields.",
      });
      return;
    }

    try {
      const docRef = doc(db, "Subjects", id);
      await updateDoc(docRef, {
        subjectName,
        className,
        group,
      });

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: "Subject updated successfully!",
      }).then(() => {
        navigate("/dashboard/subject/subjlist");
      });
    } catch (error) {
      console.error("Error updating subject: ", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "There was an error updating the subject.",
      });
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", textDecoration: "underline" }}>Edit Subject</h2>

      <form onSubmit={handleUpdate}>
        <label>Subject Name:</label>
        <input
          type="text"
          placeholder="Enter subject name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        <label>Class:</label>
        <input
          type="text"
          placeholder="Enter class"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        <label style={{ color: "green", fontWeight: "bold" }}>Select Group</label>
        <div style={{ marginBottom: "10px" }}>
          <label>
            <input
              type="radio"
              value="GeneralScience"
              checked={group === "GeneralScience"}
              onChange={(e) => setGroup(e.target.value)}
            />{" "}
            General Science
          </label>
          <br />
          <label>
            <input
              type="radio"
              value="Pre-Engineering"
              checked={group === "Pre-Engineering"}
              onChange={(e) => setGroup(e.target.value)}
            />{" "}
            Pre-Engineering
          </label>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          UPDATE
        </button>
      </form>
    </div>
  );
}
  