import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Menu, MenuItem, Typography } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import { useDispatch, useSelector } from "react-redux";
import DialogBox from "../../src/Components/common/dialog";
import { Logout } from "../assets/icons";
import "../assets/scss/navbar.scss";
import ROUTES from "../utils/routes";
import ChangePassword from "./ChangePassword";
import { logout } from "../redux/slice/loginSlice";
import { masterData } from "./MasterData";
import NotificationBell from "./Notifications/NotificationBell";

export default function Navbar() {
  const { userData } = useSelector((state) => state?.user);
  const { isLoggedIn, isLoading, role: loginRole } = useSelector((state) => state?.login);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [administrationAnchorEl, setAdministrationAnchorEl] = useState(null);
  const [isLogoutConfirmationDialog, setIsLogoutConfirmationDialog] = useState(false);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    setAnchorEl(null);
    setIsLogoutConfirmationDialog(true);
  };

  const handleLogoutConfirmation = async () => {
    dispatch(logout()).then(() => {
      setIsLogoutConfirmationDialog(false);
    }).catch((err) => {
      console.error("Logout failed", err);
    });
  };

  const handleLogoutCancelled = () => {
    setIsLogoutConfirmationDialog(false);
  };

  const handleResetPassword = () => {
    setAnchorEl(null);
    setOpen(true);
  };

  const handleAdministrationMenuClick = (event) => {
    setAdministrationAnchorEl(event.currentTarget);
  };

  const handleAdministrationMenuClose = () => {
    setAdministrationAnchorEl(null);
  };

  const handleAdministrationMenuItemClick = (path) => {
    navigate(path);
    handleAdministrationMenuClose();
  };

  const getFilteredItems = (section) => {
    if (!masterData[section]) return [];

    const userRole = (userData?.role || loginRole || "").toLowerCase();
    if (!userRole) {
      return masterData[section];
    }

    const filtered = masterData[section].filter((item) =>
      item.rolesCanAccess.some((role) => role.toLowerCase() === userRole)
    );

    return filtered.length > 0 ? filtered : masterData[section];
  };

  const getFilteredAdministrationItems = () => getFilteredItems("Administration");

  const isActive = (path) => {
    return location.pathname.toLowerCase().startsWith(path.toLowerCase());
  };

  return (
    <>
      <div className="navbar">
        <div className="navBarContainer" style={{ marginLeft: "30px" }}>
          <NavLink
            to={ROUTES.DOCUMENT_REPOSITORY}
            className={`navLink ${isActive("/document-repository") ? "activeLinkStyle" : ""}`}
          >
            Document
          </NavLink>
          <NavLink
            to={ROUTES.EMAIL}
            className={`navLink ${isActive("/credit-control/email") ? "activeLinkStyle" : ""}`}
          >
            Email
          </NavLink>
          <div
            onClick={handleAdministrationMenuClick}
            className={`navLink administrationDropdown ${isActive("/administration") ? "activeLinkStyle" : ""}`}
            style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
          >
            <span>Administration</span>
            <ArrowDropDownIcon style={{ fontSize: "18px", display: "inline-flex", verticalAlign: "middle" }} />
          </div>
        </div>

        {isLoggedIn && (
          <div className="navBarRightContainer">
            <div className="notification">
              <NotificationBell />
            </div>
            <div className="curvedMenuButton" onClick={handleMenuClick}>
              <Avatar className="userIcon">
                {userData?.user_name?.charAt(0)}
              </Avatar>
              <Typography variant="body1" className="userName">
                {userData?.user_name ?? ""}
              </Typography>
              <IconButton>
                <ArrowDropDownIcon className="WhiteArrowDropDownIcon" />
              </IconButton>
            </div>

            <div className="logoutButton" onClick={handleLogout}>
              <IconButton>
                <Logout />
              </IconButton>
            </div>
          </div>
        )}
      </div>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleResetPassword}>Change Password</MenuItem>
      </Menu>

      <Menu
        anchorEl={administrationAnchorEl}
        open={Boolean(administrationAnchorEl)}
        onClose={handleAdministrationMenuClose}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 250,
            maxHeight: 400,
            overflowY: "auto",
            boxShadow: "0 4px 20px rgba(22, 114, 222, 0.15)",
            border: "1px solid rgba(22, 114, 222, 0.1)",
            borderRadius: "8px",
            "& .MuiMenuItem-root": {
              padding: "10px 16px",
              fontSize: "14px",
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: "rgba(22, 114, 222, 0.1)",
                color: "#1672DE",
              },
            },
          },
        }}
      >
        {getFilteredAdministrationItems().map((item) => (
          <MenuItem
            key={item.id}
            onClick={() => handleAdministrationMenuItemClick(item.path)}
          >
            {item.name}
          </MenuItem>
        ))}
      </Menu>

      {open && <ChangePassword setOpen={setOpen} />}

      {isLogoutConfirmationDialog && (
        <DialogBox
          loading={isLoading}
          title="Logout"
          body="Do you want to Logout?"
          confirmText="Logout"
          isOpen={isLogoutConfirmationDialog}
          onCancel={handleLogoutCancelled}
          onConfirm={handleLogoutConfirmation}
        />
      )}
    </>
  );
}
