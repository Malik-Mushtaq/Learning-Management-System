import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  Divider,
} from "@mui/material";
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
import GridComponent from "../Components/Grid";

export default function SubjectList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This Subject record will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "Subjects", id));
        Swal.fire(
          "Deleted!",
          "The Subject record has been deleted.",
          "success"
        );
      } catch (err) {
        console.error("Error deleting Subject:", err);
        Swal.fire("Error!", "Failed to delete Subject.", "error");
      }
    }
  };

  const columns = [
    { field: "subjectName", headerName: "Subject Name", flex: 1, minWidth: 150 },
    { field: "className", headerName: "Class", flex: 1, minWidth: 100 },
    { field: "group", headerName: "Group", flex: 1, minWidth: 150 },
    
  ];

  useEffect(() => {
    const q = query(collection(db, "Subjects"), orderBy("createdAt", "desc"));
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
        console.error("Error fetching Subjects:", error);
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
        p: { xs: 1.5, sm: 3 },
      }}
    >
      <Paper
        sx={{
          width: "100%",
          maxWidth: { xs: "100%", lg: 1200 },
          mx: "auto",
          boxShadow: 3,
          borderRadius: 2,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header Section */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          sx={{ p: 2, bgcolor: "white" }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ textAlign: { xs: "center", sm: "left" } }}
          >
            Subject List
          </Typography>
          <Button
            variant="contained"
            color="success"
            size="small"
            fullWidth={true}
            sx={{
              maxWidth: { xs: "100%", sm: "120px" },
              alignSelf: { xs: "center", sm: "flex-end" },
            }}
            onClick={() => navigate("/dashboard/subject/subjreg")}
          >
            Add
          </Button>
        </Stack>

        <Divider />

        {/* Grid Section */}
        <Box
          sx={{
            p: { xs: 1, sm: 2 },
            overflowX: "auto",
            flexGrow: 1,
            "& .MuiDataGrid-root": {
              minHeight: { xs: 300, sm: 400 },
            },
          }}
        >
          <GridComponent
            rows={rows}
            loading={loading}
            columns={columns}
            onEdit={(id) => navigate(`/dashboard/subject/subjreg/${id}`)}
            onDelete={handleDelete}
          />
        </Box>
      </Paper>
    </Box>
  );
}
