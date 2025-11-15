import React, { useEffect, useState } from "react";
import Modal from "./modal";


const ListaTareas = () => {
  
  const [NuevaTarea, setNuevaTarea] = useState("");
  const [Tareas, setTareas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);


  useEffect(() => {
    const tareasGuardadas = JSON.parse(localStorage.getItem("Tareas"));
    if (tareasGuardadas) {
      setTareas(tareasGuardadas);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("Tareas", JSON.stringify(Tareas));
  }, [Tareas]);

  const submit = (e) => {
    e.preventDefault(); 

    if (NuevaTarea === ""){
        setMostrarModal(true);
      
    
    } else { 
      setTareas([...Tareas, { Tarea: NuevaTarea }]);
      setNuevaTarea("");
      
    }  
  };

  const borrarTarea = (tareaAeliminar) => {
    const TareasActualizadas = Tareas.filter((item,index) => index !== tareaAeliminar  );
    setTareas (TareasActualizadas);
  }


  // El return define la estructura visual del componente (lo que se muestra en pantalla)
  return (
     <div className="container mt-4 d-flex flex-column justify-content-center align-items-center">
      <h2 className="text-center mb-4">Ingresa tu Tarea</h2>

      {/* FORMULARIO */}
      <form onSubmit={submit} className="w-100 mt-4">
        <div className="mb-3">
          
          <input
            type="text"
            className="form-control"
            value={NuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
          />
        </div>
        <div className="text-center">
            <button type="submit" className="btn btn-success">
            Agregar
            </button>
        </div>
        </form>

      {/* LISTA DE TAREAS */}
      <div className="w-100 mt-4">
        <ul className="list-group">
          {Tareas.map((tarea, index) => (
            <li key={index} className="list-group-item d-flex justify-content-between">
              {tarea.Tarea}
              <button
                className="btn btn-outline-danger btn-sm" onClick={()=>borrarTarea(index)}
              >
                Borrar
              </button>
            </li>
          ))}
        </ul>
      </div>
           
            <Modal
            mostrar={mostrarModal}
            titulo="Error"
            mensaje="Por favor ingrese una tarea"
            cerrar={() => setMostrarModal(false)}
            />

    </div>
  
  );
};

// Exportamos el componente para poder usarlo en otros archivos
export default ListaTareas;