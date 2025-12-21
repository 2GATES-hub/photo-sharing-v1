import React, { useEffect, useState } from "react";
import { Typography, Paper, Link as MuiLink } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;
    if (!userId) return;
    fetchModel(`/user/${userId}`)
      .then((data) => {
        if (mounted) setUser(data);
      })
      .catch((e) => {
        console.error(e);
        setErr("Failed to load user");
      });
    return () => (mounted = false);
  }, [userId]);

  if (err) {
    return (
      <Typography variant="h6" color="error">
        {err}
      </Typography>
    );
  }

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Paper style={{ padding: "16px" }}>
      <Typography variant="h4" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>

      <Typography variant="body1">
        <strong>Location:</strong> {user.location}
      </Typography>
      <Typography variant="body1">
        <strong>Occupation:</strong> {user.occupation}
      </Typography>
      <Typography variant="body1" style={{ marginBottom: "10px" }}>
        <strong>Description:</strong> {user.description}
      </Typography>

      <MuiLink
        component={Link}
        to={`/photos/${user._id}`}
        underline="hover"
        variant="h6"
      >
        View Photos
      </MuiLink>
    </Paper>
  );
}

export default UserDetail;
