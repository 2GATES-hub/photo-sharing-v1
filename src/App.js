import "./App.css";

import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";

const App = (props) => {
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLoginSuccess = (user) => {
    setLoggedInUser(user);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
  };

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar user={loggedInUser} onLogout={handleLogout} />
          </Grid>
          <div className="main-topbar-buffer" />

          <Grid item sm={3}>
            <Paper className="main-grid-item">
              {loggedInUser ? <UserList /> : null}
            </Paper>
          </Grid>

          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                <Route
                  path="/users/:userId"
                  element={
                    loggedInUser ? (
                      <UserDetail />
                    ) : (
                      <Navigate to="/login-register" />
                    )
                  }
                />
                <Route
                  path="/photos/:userId"
                  element={
                    loggedInUser ? (
                      <UserPhotos />
                    ) : (
                      <Navigate to="/login-register" />
                    )
                  }
                />
                <Route
                  path="/users"
                  element={
                    loggedInUser ? (
                      <UserList />
                    ) : (
                      <Navigate to="/login-register" />
                    )
                  }
                />

                <Route
                  path="/login-register"
                  element={
                    !loggedInUser ? (
                      <LoginRegister onLoginSuccess={handleLoginSuccess} />
                    ) : (
                      <Navigate to={`/users/${loggedInUser._id}`} />
                    )
                  }
                />

                <Route path="/" element={<Navigate to="/login-register" />} />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};
export default App;