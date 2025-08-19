import React, { useState } from 'react'

export default function SymptomForm({ onAddSymptom }) {
    const [form, setForm] = useState({
        symptom: "",
        fever: "",
        cough: "",
        painLevel: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.symptom || !form.painLevel) {
            setError("Por favor completa todos los campos obligatorios.");
            return;
        }

        if (form.painLevel < 1 || form.painLevel > 10) {
            setError("El nivel de dolor debe estar entre 1 y 10.");
            return;
        }

        setError("");
        onAddSymptom(form);
        setForm({ symptom: "", fever: "", cough: "", painLevel: "" });
      };


  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white shadow-lg p-6 rounded-2xl space-y-4"
    >
      <h2 className="text-xl font-bold text-center text-blue-700">
        Registro de Síntomas
      </h2>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <input
        type="text"
        name="symptom"
        placeholder="Síntoma principal (ej. dolor de cabeza)"
        value={form.symptom}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
        required
      />

      <input
        type="text"
        name="fever"
        placeholder="Fiebre (ej. 38°C)"
        value={form.fever}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
      />

      <input
        type="text"
        name="cough"
        placeholder="Tos (ej. seca)"
        value={form.cough}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
      />

      <input
        type="number"
        name="painLevel"
        placeholder="Nivel de dolor (1-10)"
        value={form.painLevel}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
        required
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
      >
        Registrar
      </button>
    </form>
  );
}
