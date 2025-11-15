import React from "react";
import "./app.css"
import ListaTareas from "./componente/listaTareas";

const App = () => {
  return (
    <div className="container d-flex justify-content-center mt-5 ">
      <div className="col-12 col-md-6">
        <div className="card  p-4 bg-info bg-gradient bg-opacity-75 border border-black">
          <h1 className="text-center mb-4">Bienvenidos</h1>
          <ListaTareas />
        </div>
      </div>
    </div>
  );
};

export default App;