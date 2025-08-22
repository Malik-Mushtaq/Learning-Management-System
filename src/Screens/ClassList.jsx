import React, { useEffect, useState } from "react";
import { Box, Paper, Stack, Typography, Button, Divider } from "@mui/material";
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
import GridComponent from "../Components/Grid"; // same generic grid

export default function ClassList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This class record will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "Classes", id));
        Swal.fire("Deleted!", "The class record has been deleted.", "success");
      } catch (err) {
        console.error("Error deleting class:", err);
        Swal.fire("Error!", "Failed to delete class.", "error");
      }
    }
  };

  const columns = [
    { field: "className", headerName: "Class Name", flex: 1 },
    { field: "section", headerName: "Section", flex: 1 },
  ];

  useEffect(() => {
    const q = query(collection(db, "classes"), orderBy("createdAt", "desc"));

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
        console.error("Error fetching Classes:", error);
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
            Class List
          </Typography>
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => navigate("/dashboard/class/classreg")}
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
            onEdit={(id) => navigate(`/dashboard/class/classreg/${id}`)}
            onDelete={handleDelete}
          />
        </Box>
      </Paper>
    </Box>
  );
}
