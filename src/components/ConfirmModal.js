import React from "react";

function ConfirmModal({ onYes, onNo }) {
  return (
    <div className="modal-overlay">

      <div className="modal">

        <h3>
          Are you sure you want to delete this task?
        </h3>

        <div className="modal-buttons">

          <button
            className="yes-button"
            onClick={onYes}
          >
            YES
          </button>

          <button
            className="no-button"
            onClick={onNo}
          >
            NO
          </button>

        </div>

      </div>

    </div>
  );
}

export default ConfirmModal;
