import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api } from "../services/api";
import FossilsList from "./FossilsList";

const FossilContainer = () => {
  const [fossils, setFossils] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    } else {
      api.auth.getCurrentUser().then((user) => {
        if (user.error) {
          navigate("/login");
        } else {
          api.fossils.getFossils().then((data) => {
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
            setFossils(outerArray);
          });
        }
      });
    }
  }, [navigate]);

  return (
    <div>
      <FossilsList fossils={fossils} />
    </div>
  );
};

export default FossilContainer;
