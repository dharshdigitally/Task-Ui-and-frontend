import React from "react";
import { FiX } from "react-icons/fi"; // Importing the X icon

const Modal = ({ isOpen, onClose, title, children, actions }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm w-full h-full transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl z-10 transform transition-all">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <FiX size={20} />
        </button>

        {title && (
          <h2 className="text-xl font-bold mb-4 pr-8 text-gray-600 border-b border-gray-100 pb-2">
            {title}
          </h2>
        )}

        <div className="mb-4 text-gray-600">{children}</div>

        {actions && (
          <div className="flex justify-end gap-3 mt-6">{actions}</div>
        )}
      </div>
    </div>
  );
};

export default Modal;
