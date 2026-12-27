import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api } from "../services/api";
import FishList from "./FishList";

const FishContainer = () => {
  const [fishes, setFishes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    } else {
      api.fish.getFish().then((data) => {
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
        setFishes(outerArray);
      });
    }
  }, [navigate]);

  return (
    <div>
      <FishList fishes={fishes} />
    </div>
  );
};

export default FishContainer;
