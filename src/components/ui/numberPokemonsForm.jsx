// src/components/ui/ConfirmModal.jsx
import React, { useState } from "react";

export default function NumberPokemonsForm({ isOpen, onClose, onConfirm }) {
  const [count, setCount] = useState("");

  if (!isOpen) return null;

  const handleConfirm = () => {
    const parsedCount = count.trim() === "" ? null : parseInt(count, 10);
    onConfirm(parsedCount);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-30">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">Confirmar acción</h2>
        <p className="mb-4">¿Deseas generar una cantidad aleatoria de Pokémons?</p>
        <p className="mb-4">Si no agrega un número puede obtener todos los registros</p>

        <label className="block mb-4">
          <span className="text-gray-700">Cantidad (opcional):</span>
          <input
            type="number"
            min="1"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="Ej: 10"
          />
        </label>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
