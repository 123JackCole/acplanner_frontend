import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api } from "../services/api";
import BugsList from "./BugsList";

const BugsContainer = () => {
  const [bugs, setBugs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    } else {
      api.auth.getCurrentUser().then((user) => {
        if (user.error) {
          navigate("/login");
        } else {
          api.bugs.getBugs().then((data) => {
            let outerArray = [];
            let innerArray = [];
            let length = data.length + (4 - (data.length % 4));
            for (let i = 0; i < length; i++) {
              data[i] ? innerArray.push(data[i]) : innerArray.push(null);
              if (innerArray.length === 4) {
                outerArray.push(innerArray);
                innerArray = [];
              }
            }
            setBugs(outerArray);
          });
        }
      });
    }
  }, [navigate]);

  return (
    <div>
      <BugsList bugs={bugs} />
    </div>
  );
};

export default BugsContainer;
