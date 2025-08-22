import React, { useEffect, useState } from "react";
import { Box, Paper, Stack, Typography, Button, Divider, Link } from "@mui/material";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../Firebase/Firebase";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import GridComponent from "../Components/Grid"; // Reusable grid table

export default function SyllabusList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This syllabus will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "Syllabus", id));
        Swal.fire("Deleted!", "The syllabus has been deleted.", "success");
      } catch (err) {
        console.error("Error deleting syllabus:", err);
        Swal.fire("Error!", "Failed to delete syllabus.", "error");
      }
    }
  };

  const columns = [
    { field: "subjectName", headerName: "Subject", flex: 1 },
    { field: "className", headerName: "Class", flex: 1 },
    {
      field: "pdfUrl",
      headerName: "PDF",
      flex: 1,
      renderCell: (params) => (
        <Link
          href={params.value}
          target="_blank"
          rel="noopener"
          underline="hover"
          sx={{ color: "green", fontWeight: "bold" }}
        >
          View PDF
        </Link>
      ),
    },
  ];

  useEffect(() => {
    const q = query(collection(db, "Syllabus"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRows(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching Syllabus:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        bgcolor: "#f5f5f5",
        minHeight: "80vh",
        width: "100%",
        p: 3,
      }}
    >
      <Paper
        sx={{
          width: "100%",
          maxWidth: { xs: "100%", md: 1200 },
          mx: "auto",
          boxShadow: 3,
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          sx={{ p: 2, bgcolor: "white" }}
        >
          <Typography variant="h6" fontWeight="bold">
            Syllabus List
          </Typography>
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => navigate("/dashboard/syllabus/syllabusreg")}
          >
            Add
          </Button>
        </Stack>
        <Divider />
        <Box sx={{ p: 2, overflowX: "auto" }}>
          <GridComponent
            rows={rows}
            loading={loading}
            columns={columns}
            onEdit={(id) => navigate(`/dashboard/syllabus/syllabusadd/${id}`)}
            onDelete={handleDelete}
          />
        </Box>
      </Paper>
    </Box>
  );
}
