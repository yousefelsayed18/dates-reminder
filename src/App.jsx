import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Datescode from "./Components/Datescode/Datescode";
import Rectanglecode from "./Components/Rectanglecode/Rectanglecode";
import Buttonscode from "./Components/Buttonscode/Buttonscode";
import { person } from "./Components/Arrcode/Arrcode";

function App() {
  const [count, setCount] = useState(0);
  const [items, setitems] = useState(person)
  function deleteItems(){
    setitems([])
  }
  function returnItem(){
    setitems(person)
  }

  return (
    <>
      <div className="w-full sm:w-8/12 mt-7 mx-3.5 m-auto">
        <Datescode person  ={items} />
        <Rectanglecode person = {items} />
        <Buttonscode deleteItems={deleteItems} returnItem={returnItem}/>
      </div>
    </>
  );
}

export default App;
