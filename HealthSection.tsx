import { HealthData } from "../types";
import { Stethoscope } from "lucide-react";

interface Props {
  data: HealthData;
  onDigestivosChange: (values: string[]) => void;
  onEnfermedadesChange: (values: string[]) => void;
  onMedicamentosActualesChange: (values: string[]) => void;
  onFieldChange: (field: keyof HealthData, value: string) => void;
}

export default function HealthSection({
  data,
  onDigestivosChange,
  onEnfermedadesChange,
  onMedicamentosActualesChange,
  onFieldChange,
}: Props) {
  const handleCheckboxChange = (
    category: "digestivos" | "enfermedades" | "medicamentosActuales",
    value: string,
    checked: boolean
  ) => {
    const currentArray =
      category === "digestivos"
        ? data.digestivos
        : category === "enfermedades"
        ? data.enfermedades
        : data.medicamentosActuales;

    const newArray = checked
      ? [...currentArray, value]
      : currentArray.filter((item) => item !== value);

    if (category === "digestivos") onDigestivosChange(newArray);
    else if (category === "enfermedades") onEnfermedadesChange(newArray);
    else onMedicamentosActualesChange(newArray);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Stethoscope className="w-6 h-6" />
        Salud y Enfermedad
      </h2>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Antecedentes Digestivos:</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["Diarrea", "Estreñimiento", "Gastritis", "Úlcera", "Náuseas", "Pirosis", "Vómito", "Colitis"].map(
            (item) => (
              <label key={item} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.digestivos.includes(item)}
                  onChange={(e) =>
                    handleCheckboxChange("digestivos", item, e.target.checked)
                  }
                  className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
                />
                <span className="text-sm">{item}</span>
              </label>
            )
          )}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Enfermedades Diagnosticadas:</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "Diabetes Mellitus 1",
            "Diabetes Mellitus 2",
            "Hipertensión",
            "Dislipidemia",
            "SOP",
            "Síndrome Metabólico",
            "Cáncer",
            "Otro",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.enfermedades.includes(item)}
                onChange={(e) =>
                  handleCheckboxChange("enfermedades", item, e.target.checked)
                }
                className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
              />
              <span className="text-sm">{item}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-1">¿Toma medicamentos?</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.tomaMedicamentos}
            onChange={(e) => onFieldChange("tomaMedicamentos", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Menciona todos los medicamentos:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.medicamentosLista}
            onChange={(e) => onFieldChange("medicamentosLista", e.target.value)}
            rows={2}
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Medicamentos actuales:</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "Laxantes",
            "Diuréticos",
            "Antiácidos",
            "Analgésicos",
            "Antihistamínicos",
            "Medicamentos para bajar de peso",
            "Hipoglucemiantes",
            "Hipolipemiantes",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.medicamentosActuales.includes(item)}
                onChange={(e) =>
                  handleCheckboxChange("medicamentosActuales", item, e.target.checked)
                }
                className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
              />
              <span className="text-sm">{item}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Observaciones:</label>
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.observaciones}
          onChange={(e) => onFieldChange("observaciones", e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );
}
