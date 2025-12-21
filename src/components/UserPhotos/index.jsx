import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  Divider,
  Link as MuiLink,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [err, setErr] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});

  const refreshPhotos = () => {
    if (!userId) return;
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => {
        setPhotos(data);
      })
      .catch((e) => {
        console.error(e);
        setErr("Failed to load photos");
      });
  };

  useEffect(() => {
    refreshPhotos();
    const handlePhotoUpload = () => {
      refreshPhotos();
    };

    window.addEventListener("photo_uploaded", handlePhotoUpload);

    return () => {
      window.removeEventListener("photo_uploaded", handlePhotoUpload);
    };
  }, [userId]);

  const handleCommentChange = (photoId, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [photoId]: value,
    }));
  };

  const handleSubmitComment = async (photoId) => {
    const commentText = commentInputs[photoId];
    if (!commentText || commentText.trim() === "") return;

    try {
      const response = await fetch(
        `https://8yxvfs-8081.csb.app/photosOfUser/commentsOfPhoto/${photoId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ comment: commentText }),
          credentials: "include",
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `HTTP error! status: ${response.status}`);
      }

      handleCommentChange(photoId, "");
      refreshPhotos();
    } catch (error) {
      console.error("Error posting comment:", error);
      alert("Failed to post comment: " + error.message);
    }
  };

  if (err) {
    return (
      <Typography variant="h6" color="error">
        {err}
      </Typography>
    );
  }

  if (!photos) {
    return <Typography>Loading...</Typography>;
  }

  if (photos.length === 0) {
    return (
      <Typography variant="h6" color="error">
        No photos found for this user.
      </Typography>
    );
  }

  return (
    <div>
      {photos.map((photo) => (
        <Paper
          key={photo._id}
          style={{ padding: "16px", marginBottom: "20px" }}
        >
          <img
            src={`https://8yxvfs-8081.csb.app/images/${photo.file_name}`}
            alt="user_photo"
            style={{ width: "100%", maxWidth: "600px", borderRadius: "8px" }}
          />
          <Typography variant="body2" color="textSecondary" gutterBottom>
            Posted on: {new Date(photo.date_time).toLocaleString()}
          </Typography>

          <Divider style={{ margin: "10px 0" }} />

          <div style={{ marginBottom: "10px" }}>
            <Typography variant="subtitle1">Comments:</Typography>
            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((comment) => (
                <div
                  key={comment._id}
                  style={{
                    marginBottom: "8px",
                    paddingLeft: "10px",
                    borderLeft: "2px solid #eee",
                  }}
                >
                  <Typography variant="body2">
                    <MuiLink
                      component={Link}
                      to={`/users/${comment.user?._id}`}
                      underline="hover"
                      style={{ fontWeight: "bold" }}
                    >
                      {comment.user
                        ? `${comment.user.first_name} ${comment.user.last_name}`
                        : "Unknown"}
                    </MuiLink>{" "}
                    <span style={{ color: "#888", fontSize: "0.8em" }}>
                      — {new Date(comment.date_time).toLocaleString()}
                    </span>
                  </Typography>
                  <Typography variant="body2">{comment.comment}</Typography>
                </div>
              ))
            ) : (
              <Typography variant="body2" color="textSecondary">
                No comments yet.
              </Typography>
            )}
          </div>

          <Grid container spacing={1} alignItems="center">
            <Grid item xs={10}>
              <TextField
                label="Add a comment..."
                variant="outlined"
                size="small"
                fullWidth
                value={commentInputs[photo._id] || ""}
                onChange={(e) => handleCommentChange(photo._id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSubmitComment(photo._id);
                }}
              />
            </Grid>
            <Grid item xs={2}>
              <Button
                variant="contained"
                color="primary"
                size="medium"
                onClick={() => handleSubmitComment(photo._id)}
                fullWidth
              >
                Post
              </Button>
            </Grid>
          </Grid>
        </Paper>
      ))}
    </div>
  );
}

export default UserPhotos;
