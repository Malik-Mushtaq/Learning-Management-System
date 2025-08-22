// Layout.jsx
import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  CssBaseline,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SchoolIcon from "@mui/icons-material/School";
import PeopleIcon from "@mui/icons-material/People";
import ClassIcon from "@mui/icons-material/Class";
import BookIcon from "@mui/icons-material/Book";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";
import FormIcon from "@mui/icons-material/InsertDriveFile";
import AllocateIcon from "@mui/icons-material/TrendingFlat";
import TransferIcon from "@mui/icons-material/DriveFileMoveOutline";
import SubjectIcon from "@mui/icons-material/Subject";
import FeesIcon from "@mui/icons-material/MonetizationOn";
import InboxIcon from "@mui/icons-material/MoveToInbox";

import { useNavigate } from "react-router-dom";
import DrawerUi from "./DashboardUi";

const drawerWidth = 240;

export default function Layout(props) {
  const { window, children } = props;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openMenu, setOpenMenu] = useState(null); // only one menu open
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const container = window !== undefined ? () => window().document.body : undefined;
  const userstart = localStorage.getItem("name") || "U";

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleLogoClick = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const handleLogout = () => {
    handleCloseMenu();
    localStorage.clear();
    navigate("/");
  };

  const handleMenuToggle = (menuKey) => {
    setOpenMenu((prev) => (prev === menuKey ? null : menuKey));
  };

  const onDrawerItemClick = () => {
    if (mobileOpen) setMobileOpen(false);
  };

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar />
      <Box sx={{ overflow: "auto", flexGrow: 1 }}>
        <List component="nav">
          {/* Students */}
          <ListItemButton onClick={() => handleMenuToggle("students")}>
            <ListItemIcon><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Students" />
            {openMenu === "students" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "students"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/student/studentlist"); onDrawerItemClick(); }}>
                <ListItemIcon><InboxIcon /></ListItemIcon>
                <ListItemText primary="Students List" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/student/studentreg"); onDrawerItemClick(); }}>
                <ListItemIcon><AddIcon /></ListItemIcon>
                <ListItemText primary="Add Student" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/student/studenttransfer"); onDrawerItemClick(); }}>
                <ListItemIcon><TransferIcon /></ListItemIcon>
                <ListItemText primary="Transfer Student" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Teachers */}
          <ListItemButton onClick={() => handleMenuToggle("teachers")}>
            <ListItemIcon><SchoolIcon /></ListItemIcon>
            <ListItemText primary="Teachers" />
            {openMenu === "teachers" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "teachers"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("teacher/teacherlist"); onDrawerItemClick(); }}>
                <ListItemIcon><InboxIcon /></ListItemIcon>
                <ListItemText primary="Teachers List" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("teacher/teacherreg"); onDrawerItemClick(); }}>
                <ListItemIcon><AddIcon /></ListItemIcon>
                <ListItemText primary="Add Teacher" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("teacher/teachertransfer"); onDrawerItemClick(); }}>
                <ListItemIcon><AllocateIcon /></ListItemIcon>
                <ListItemText primary="Transfer Allocation" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Subjects */}
          <ListItemButton onClick={() => handleMenuToggle("subjects")}>
            <ListItemIcon><SubjectIcon /></ListItemIcon>
            <ListItemText primary="Subjects" />
            {openMenu === "subjects" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "subjects"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/subject/subjlist"); onDrawerItemClick(); }}>
                <ListItemIcon><InboxIcon /></ListItemIcon>
                <ListItemText primary="Subjects List" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/subject/subjreg"); onDrawerItemClick(); }}>
                <ListItemIcon><AddIcon /></ListItemIcon>
                <ListItemText primary="Add Subject" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Schools */}
          <ListItemButton onClick={() => handleMenuToggle("schools")}>
            <ListItemIcon><SchoolIcon /></ListItemIcon>
            <ListItemText primary="Schools" />
            {openMenu === "schools" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "schools"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/school/schoolreg"); onDrawerItemClick(); }}>
                <ListItemIcon><AddIcon /></ListItemIcon>
                <ListItemText primary="School Registration" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Admission */}
          <ListItemButton onClick={() => handleMenuToggle("admission")}>
            <ListItemIcon><AddIcon /></ListItemIcon>
            <ListItemText primary="Admission" />
            {openMenu === "admission" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "admission"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("admission/admissionform"); onDrawerItemClick(); }}>
                <ListItemIcon><FormIcon /></ListItemIcon>
                <ListItemText primary="Admission Form" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Syllabus */}
          <ListItemButton onClick={() => handleMenuToggle("syllabus")}>
            <ListItemIcon><ClassIcon /></ListItemIcon>
            <ListItemText primary="Syllabus" />
            {openMenu === "syllabus" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "syllabus"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("syllabus/syllabusreg"); onDrawerItemClick(); }}>
                <ListItemIcon><AddIcon /></ListItemIcon>
                <ListItemText primary="Syllabus Form" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("syllabus/syllabuslist"); onDrawerItemClick(); }}>
                <ListItemIcon><InboxIcon /></ListItemIcon>
                <ListItemText primary="Syllabus" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Fees */}
          <ListItemButton onClick={() => handleMenuToggle("fees")}>
            <ListItemIcon><FeesIcon /></ListItemIcon>
            <ListItemText primary="Fees" />
            {openMenu === "fees" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "fees"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("fees/feesstructure"); onDrawerItemClick(); }}>
                <ListItemIcon><AddIcon /></ListItemIcon>
                <ListItemText primary="Fees Structure" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("fees/feessubmission"); onDrawerItemClick(); }}>
                <ListItemIcon><InboxIcon /></ListItemIcon>
                <ListItemText primary="Fees Submission" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Classes */}
          <ListItemButton onClick={() => handleMenuToggle("classes")}>
            <ListItemIcon><ClassIcon /></ListItemIcon>
            <ListItemText primary="Class" />
            {openMenu === "classes" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "classes"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/class/classlist"); onDrawerItemClick(); }}>
                <ListItemIcon><InboxIcon /></ListItemIcon>
                <ListItemText primary="Classes List" />
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={() => { setOpen(true); navigate("/dashboard/class/classreg"); onDrawerItemClick(); }}>
                <ListItemIcon><FormIcon /></ListItemIcon>
                <ListItemText primary="Class Form" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Exams */}
          <ListItemButton onClick={() => handleMenuToggle("exams")}>
            <ListItemIcon><AssignmentIcon /></ListItemIcon>
            <ListItemText primary="Exams" />
            {openMenu === "exams" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openMenu === "exams"} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }} onClick={()=>{setOpen(true); navigate("/dashboard/exams/schedule"); onDrawerItemClick(); }}>
                <ListItemIcon><FormIcon /></ListItemIcon>
                <ListItemText primary="Exams Schedule"/>
              </ListItemButton>
              <ListItemButton sx={{ pl: 4 }} onClick={()=>{setOpen(true); navigate("/dashboard/exams/results"); onDrawerItemClick(); }}>
                <ListItemIcon><FormIcon /></ListItemIcon>
                <ListItemText primary="Exam Results" />
              </ListItemButton>
            </List>
          </Collapse>
        </List>
      </Box>
      
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          bgcolor: "green",
          
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
            aria-label="open drawer"
          >
            <MenuIcon />
          </IconButton>

          <SchoolIcon sx={{ mr: 1 }} />
          <Typography
  variant="h6"
  noWrap
  sx={{
    flexGrow: 1,
    fontWeight: "bold",
    cursor: "pointer",
    display: { xs: "none", sm: "block" }, // show full name only on sm+
  }}
  onClick={() => { setOpen(false); navigate("/dashboard"); }}
>
  Learning Management System
</Typography>

{/* Mobile: show LMS instead */}
<Typography
  variant="h6"
  noWrap
  sx={{
    flexGrow: 1,
    fontWeight: "bold",
    cursor: "pointer",
    display: { xs: "block", sm: "none" }, // only show on xs screens
  }}
  onClick={() => { setOpen(false); navigate("/dashboard"); }}
>
  LMS
</Typography>


          <IconButton color="inherit" onClick={handleLogoClick} sx={{ ml: 1 }}>
            <Avatar sx={{ bgcolor: "lightgray", color: "black" }}>
              {userstart.charAt(0)}
            </Avatar>
          </IconButton>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu}>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile */}
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: "block", sm: "none" }, "& .MuiDrawer-paper": { width: drawerWidth } }}
        >
          {drawerContent}
        </Drawer>

        {/* Desktop */}
        <Drawer
          variant="permanent"
          open
          sx={{ display: { xs: "none", sm: "block" }, "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" } }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 1, width: "100%" }}>
        <Toolbar />
        {open ? children : <DrawerUi />}
      </Box>
    </Box>
  );
}

Layout.propTypes = {
  window: PropTypes.func,
  children: PropTypes.node,
};
