import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import DisplayElement from "./Components/DisplayElement";
import Buttons from "./Components/Buttons";
import { useState } from "react";
import { evaluate } from "mathjs";

function App() {
  const [CalVal, setCalVal] = useState("");

  const handleButtonClick = (e) => {
    if (e.target.innerText === "C") {
      setCalVal(" ");
    } else if (e.target.innerText === "=") {
      const result = evaluate(CalVal);
      setCalVal(result);
    } else {
      setCalVal((prev) => prev + e.target.innerText);
    }
  };

  return (
    <>
      <div className="calculator">
        <DisplayElement value={CalVal}></DisplayElement>
        <Buttons handleClick={handleButtonClick}></Buttons>
      </div>
    </>
  );
}

export default App;
