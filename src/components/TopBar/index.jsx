import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Dialog,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function TopBar({ user, onLogout }) {
  const [openUpload, setOpenUpload] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!uploadFile) return;

    const formData = new FormData();
    formData.append("file", uploadFile);

    try {
      const response = await fetch("https://8yxvfs-8081.csb.app/photos/new", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || "Upload failed");
      }

      setOpenUpload(false);
      setUploadFile(null);
      alert("Photo uploaded successfully!");

      if (user) {
        navigate(`/photos/${user._id}`);
      }

      window.dispatchEvent(new Event("photo_uploaded"));
    } catch (err) {
      console.error(err);
      alert("Error uploading photo: " + err.message);
    }
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h5" color="inherit" style={{ flexGrow: 1 }}>
          {user ? `Hi ${user.first_name}` : "Please Login"}
        </Typography>

        {user && (
          <>
            <Button color="inherit" onClick={() => setOpenUpload(true)}>
              Add Photo
            </Button>
            <Button color="inherit" onClick={onLogout}>
              Logout
            </Button>
          </>
        )}

        <Dialog open={openUpload} onClose={() => setOpenUpload(false)}>
          <DialogContent>
            <Typography variant="h6" gutterBottom>
              Upload Photo
            </Typography>
            <input
              type="file"
              onChange={(e) => setUploadFile(e.target.files[0])}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleUpload} color="primary" variant="contained">
              Upload
            </Button>
            <Button onClick={() => setOpenUpload(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      </Toolbar>
    </AppBar>
  );
}
export default TopBar;
