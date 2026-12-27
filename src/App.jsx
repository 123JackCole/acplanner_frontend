import { useState, useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router";
import { api } from "./services/api";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import NewUser from "./components/NewUser";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import BugsContainer from "./components/BugsContainer";
import FishContainer from "./components/FishContainer";
import FossilsContainer from "./components/FossilsContainer";
import VillagersContainer from "./components/VillagersContainer";

function App() {
  const [auth, setAuth] = useState({ user: {} });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.auth.getCurrentUser().then((user) => {
        setAuth((previous) => ({ ...previous, user }));
      });
    }
  }, []);

  const login = (data) => {
    const updatedState = {
      ...auth,
      user: { id: data.id, username: data.username },
    };
    localStorage.setItem("token", data.jwt);
    setAuth(updatedState);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuth({ user: {} });
  };

  const newUser = (event, redirect) => {
    event.preventDefault();
    let newUser = {
      username: event.target.elements.username.value,
      password: event.target.elements.password.value,
    };
    api.auth.newUser(newUser).then((res) => {
      if (!res.error) {
        login(res);
        redirect();
      }
    });
  };

  return (
    <HashRouter>
      <header>
        <Navbar logout={logout} />
      </header>
      <div>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route
            path="/signup"
            element={<NewUser appState={auth} onNewUser={newUser} />}
          />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bugs/*" element={<BugsContainer />} />
          <Route path="/fish/*" element={<FishContainer />} />
          <Route path="/fossils/*" element={<FossilsContainer />} />
          <Route path="/villagers/*" element={<VillagersContainer />} />
          <Route path="*" element={null} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
