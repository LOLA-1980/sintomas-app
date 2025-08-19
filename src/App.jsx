import { useState } from "react";
import SymptomForm from "./components/SymptomForm";
import SymptomList from "./components/SymptomList";

function App() {
  const [symptoms, setSymptoms] = useState([]);

  const handleAddSymptom = (symptom) => {
    setSymptoms([...symptoms, symptom]);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-xl bg-white p-8 md:p-12 rounded-xl shadow-lg">
        <SymptomForm onAddSymptom={handleAddSymptom} />
        <SymptomList symptoms={symptoms} />
      </div>
    </div>
  );
}

export default App;
