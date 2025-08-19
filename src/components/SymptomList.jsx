export default function SymptomList({ symptoms }) {
  return (
    <div className="w-full mt-6 bg-white p-4 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-2">Síntomas Registrados</h2>
      {symptoms.length === 0 ? (
        <p className="text-gray-500">No hay síntomas registrados aún.</p>
      ) : (
        <ul className="space-y-2">
          {symptoms.map((s, index) => (
            <li
              key={index}
              className="p-3 border rounded-md bg-gray-50 shadow-sm"
            >
              <p><strong>Síntoma:</strong> {s.symptom}</p>
              {s.fever && <p><strong>Fiebre:</strong> {s.fever}</p>}
              {s.cough && <p><strong>Tos:</strong> {s.cough}</p>}
              <p><strong>Nivel de dolor:</strong> {s.painLevel}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
