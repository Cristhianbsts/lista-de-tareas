import React from "react";

const Modal = ({ mostrar, titulo, mensaje, cerrar }) => {
  return (
    <>
      {mostrar && (
        <>
          <div className="modal fade show d-block " tabIndex="-1" role="dialog">
            <div className="modal-dialog" role="document">
              <div className="modal-content bg-secondary-subtle">
                <div className="modal-header">
                  <h5 className="modal-title text-center w-100">{titulo}</h5>
                </div>
                <div className="modal-body text-center w-100">
                  <p>{mensaje}</p>
                </div>
                <div className="modal-footer d-flex justify-content-center">
                  <button className="btn btn-secondary" onClick={cerrar}>
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>

         
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};

export default Modal;
