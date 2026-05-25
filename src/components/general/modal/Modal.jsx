import { useState, useEffect, createContext, useContext } from 'react';

// Create a context for modal state
export const ModalProvider = createContext();

const Modal = ({ show, children, closeable }) => {
  const [isModalOpen, setIsModalOpen] = useState(show);

  // Sincroniza el estado interno con la prop show
  useEffect(() => {
    setIsModalOpen(show);
  }, [show]);

  const handleOpen = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <ModalProvider.Provider value={{ isModalOpen, handleOpen, handleClose}}>
      <div className={`modal ${isModalOpen ? 'is-active' : ''}`}>
        <div className="modal-background"></div>
        <div className="modal-content">
          {children}
        </div>
        {closeable ? null : (
          <button className="modal-close is-large" aria-label="close" onClick={handleClose}></button>
        )}
      </div>
    </ModalProvider.Provider>
  );
};

export default Modal;
