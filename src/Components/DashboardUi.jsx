// DrawerUi.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Grow,
  CircularProgress,
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import ClassIcon from "@mui/icons-material/Class";
import BookIcon from "@mui/icons-material/Book";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";

import { db } from "../Firebase/Firebase"; // adjust path
import { collection, getDocs } from "firebase/firestore";

export default function DrawerUi() {
  const username = localStorage.getItem("name") || "Admin";

  // Dynamic greeting with emoji
  const hour = new Date().getHours();
  let greeting = "Hello";
  let emoji = "👋";
  if (hour < 12) {
    greeting = "Good Morning";
    emoji = "☀️";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
    emoji = "🌤️";
  } else {
    greeting = "Good Evening";
    emoji = "🌙";
  }

  // Date
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Stats state
  const [stats, setStats] = useState({
    schools: 0,
    classes: 0,
    subjects: 0,
    teachers: 0,
    students: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch counts from Firebase
  useEffect(() => {
    const fetchData = async () => {
      try {
        const schoolsSnap = await getDocs(collection(db, "Schools"));
        const classesSnap = await getDocs(collection(db, "classes"));
        const subjectsSnap = await getDocs(collection(db, "Subjects"));
        const teachersSnap = await getDocs(collection(db, "Teachers"));
        const studentsSnap = await getDocs(collection(db, "Students"));

        setStats({
          schools: schoolsSnap.size,
          classes: classesSnap.size,
          subjects: subjectsSnap.size,
          teachers: teachersSnap.size,
          students: studentsSnap.size,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statsData = [
    { label: "Schools", value: stats.schools, icon: <SchoolIcon />, color: "primary.main" },
    { label: "Classes", value: stats.classes, icon: <ClassIcon />, color: "secondary.main" },
    { label: "Subjects", value: stats.subjects, icon: <BookIcon />, color: "success.main" },
    { label: "Teachers", value: stats.teachers, icon: <PersonIcon />, color: "warning.main" },
    { label: "Students", value: stats.students, icon: <PeopleIcon />, color: "error.main" },
  ];

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 5 } }}>
      {/* Header Section */}
      <Box
        sx={{
          background: "linear-gradient(90deg, #2196F3 0%, #42A5F5 100%)",
          borderRadius: 4,
          p: 3,
          mb: 3,
          color: "#fff",
          boxShadow: 3,
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap">
          <Box>
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              {greeting}, {username}! {emoji}
            </Typography>
            <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
              Here’s an overview of your school system today.
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{ mt: { xs: 2, sm: 0 }, fontWeight: 500 }}
          >
            {today}
          </Typography>
        </Box>
      </Box>

      {/* Stats Cards */}
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" mt={5}>
          <CircularProgress size={50} />
        </Box>
      ) : (
        <Grid container spacing={2} mt={1}>
          {statsData.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Grow in={true} style={{ transitionDelay: `${index * 150}ms` }}>
                <Card
                  sx={{
                    textAlign: "center",
                    p: { xs: 2, sm: 3 },
                    borderRadius: 3,
                    boxShadow: 3,
                    transition: "0.3s",
                    "&:hover": {
                      boxShadow: 6,
                      transform: "translateY(-5px) scale(1.02)",
                    },
                  }}
                >
                  <CardContent>
                    <Avatar sx={{ bgcolor: item.color, mx: "auto", mb: 1 }}>
                      {item.icon}
                    </Avatar>
                    <Typography variant="body1" fontWeight="500">
                      {item.label}
                    </Typography>
                    <Typography variant="h5" fontWeight="bold">
                      {item.value}
                    </Typography>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
