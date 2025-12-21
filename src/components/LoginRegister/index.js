import React, { useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  Link,
} from "@mui/material";

function LoginRegister({ onLoginSuccess }) {
  const [loginName, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [registerData, setRegisterData] = useState({
    login_name: "",
    password: "",
    passwordConf: "",
    first_name: "",
    last_name: "",
    location: "",
    description: "",
    occupation: "",
  });
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch("https://8yxvfs-8081.csb.app/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ login_name: loginName, password }),
        credentials: "include",
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || "Login failed");
      }

      const user = await response.json();
      onLoginSuccess(user);
    } catch (err) {
      setMessage("Login failed: " + err.message);
    }
  };

  const handleRegister = async () => {
    if (registerData.password !== registerData.passwordConf) {
      setMessage("Passwords do not match");
      return;
    }
    try {
      const response = await fetch("https://8yxvfs-8081.csb.app/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
        credentials: "include",
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || "Registration failed");
      }

      setMessage("Registration successful! Please login.");
      setRegisterData({
        login_name: "",
        password: "",
        passwordConf: "",
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "",
      });
      setShowRegister(false);
    } catch (err) {
      setMessage("Registration failed: " + err.message);
    }
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography color="error" align="center">
          {message}
        </Typography>
      </Grid>

      {!showRegister ? (
        <Grid item xs={6}>
          <Paper style={{ padding: 16 }}>
            <Typography variant="h5" gutterBottom>
              Login
            </Typography>
            <TextField
              label="Login Name"
              fullWidth
              margin="normal"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleLogin}
              fullWidth
              style={{ marginTop: 10 }}
            >
              Login
            </Button>
            <Typography
              variant="body2"
              style={{ marginTop: 15, textAlign: "center" }}
            >
              Don't have an account?{" "}
              <Link
                component="button"
                variant="body2"
                onClick={() => {
                  setShowRegister(true);
                  setMessage("");
                }}
              >
                Register here
              </Link>
            </Typography>
          </Paper>
        </Grid>
      ) : (
        <Grid item xs={8}>
          <Paper style={{ padding: 16 }}>
            <Typography variant="h5" gutterBottom>
              Register User
            </Typography>
            <TextField
              label="Login Name"
              fullWidth
              margin="normal"
              value={registerData.login_name}
              onChange={(e) =>
                setRegisterData({ ...registerData, login_name: e.target.value })
              }
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  label="First Name"
                  fullWidth
                  margin="normal"
                  value={registerData.first_name}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      first_name: e.target.value,
                    })
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Last Name"
                  fullWidth
                  margin="normal"
                  value={registerData.last_name}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      last_name: e.target.value,
                    })
                  }
                />
              </Grid>
            </Grid>
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
            />
            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              margin="normal"
              value={registerData.passwordConf}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  passwordConf: e.target.value,
                })
              }
            />
            <TextField
              label="Location"
              fullWidth
              margin="normal"
              value={registerData.location}
              onChange={(e) =>
                setRegisterData({ ...registerData, location: e.target.value })
              }
            />
            <TextField
              label="Description"
              fullWidth
              margin="normal"
              value={registerData.description}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  description: e.target.value,
                })
              }
            />
            <TextField
              label="Occupation"
              fullWidth
              margin="normal"
              value={registerData.occupation}
              onChange={(e) =>
                setRegisterData({ ...registerData, occupation: e.target.value })
              }
            />
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleRegister}
                fullWidth
              >
                Register Me
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setShowRegister(false);
                  setMessage("");
                }}
                fullWidth
              >
                Cancel
              </Button>
            </div>
          </Paper>
        </Grid>
      )}
    </Grid>
  );
}
export default LoginRegister;
