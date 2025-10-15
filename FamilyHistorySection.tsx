import { FamilyHistory } from "../types";
import { Users } from "lucide-react";

interface Props {
  data: FamilyHistory;
  onChange: (field: string, value: boolean) => void;
}

export default function FamilyHistorySection({ data, onChange }: Props) {
  const familiares = ["Papá", "Mamá", "Abuelos Maternos", "Abuelos Paternos"];
  const condiciones = [
    { key: "obesidad", label: "Obesidad" },
    { key: "diabetes", label: "Diabetes" },
    { key: "hta", label: "HTA" },
    { key: "cancer", label: "Cáncer" },
    { key: "hipercol", label: "Hipercolesterolemia" },
    { key: "hipertrig", label: "Hipertrigliceridemia" },
    { key: "cardio", label: "Cardiopatías" },
    { key: "dislip", label: "Dislipidemias" },
    { key: "renal", label: "Renal" },
    { key: "hepatica", label: "Hepática" },
    { key: "endo", label: "Endócrino-metabólicas" },
  ];

  const getFamilyPrefix = (familiar: string): string => {
    switch (familiar) {
      case "Papá":
        return "papa";
      case "Mamá":
        return "mama";
      case "Abuelos Maternos":
        return "abm";
      case "Abuelos Paternos":
        return "abp";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Users className="w-6 h-6" />
        Antecedentes Heredo-familiares
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left border">Familiar</th>
              {condiciones.map((cond) => (
                <th key={cond.key} className="p-2 text-center border">
                  {cond.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {familiares.map((familiar) => {
              const prefix = getFamilyPrefix(familiar);
              return (
                <tr key={familiar}>
                  <td className="p-2 font-medium border">{familiar}</td>
                  {condiciones.map((cond) => {
                    const fieldName = `${prefix}_${cond.key}`;
                    return (
                      <td key={fieldName} className="p-2 text-center border">
                        <input
                          type="checkbox"
                          checked={data[fieldName] || false}
                          onChange={(e) => onChange(fieldName, e.target.checked)}
                          className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
                        />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
