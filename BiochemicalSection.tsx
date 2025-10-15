import { BiochemicalData } from "../types";
import { Beaker } from "lucide-react";
import { Radar } from "react-chartjs-2";
import * as calc from "../utils/calculations";

interface Props {
  data: BiochemicalData;
  genero: string;
  onChange: (field: keyof BiochemicalData, value: number) => void;
}

export default function BiochemicalSection({ data, genero, onChange }: Props) {
  const evaluations = {
    glucosa: data.glucosa ? calc.evaluarGlucosa(data.glucosa) : null,
    hba1c: data.hba1c ? calc.evaluarHbA1c(data.hba1c) : null,
    colesterol: data.colesterol ? calc.evaluarColesterol(data.colesterol) : null,
    trigliceridos: data.trigliceridos
      ? calc.evaluarTrigliceridos(data.trigliceridos)
      : null,
    acidoUrico: data.acidoUrico
      ? calc.evaluarAcidoUrico(data.acidoUrico, genero)
      : null,
    creatinina: data.creatinina
      ? calc.evaluarCreatinina(data.creatinina, genero)
      : null,
    urea: data.urea ? calc.evaluarUrea(data.urea) : null,
    hemoglobina: data.hemoglobina
      ? calc.evaluarHemoglobina(data.hemoglobina, genero)
      : null,
    plaquetas: data.plaquetas ? calc.evaluarPlaquetas(data.plaquetas) : null,
  };

  const chartData = {
    labels: ["Glucosa", "HbA1c", "Colesterol", "Triglicéridos"],
    datasets: [
      {
        label: "Valores Bioquímicos",
        data: [data.glucosa || 0, data.hba1c || 0, data.colesterol || 0, data.trigliceridos || 0],
        fill: true,
        backgroundColor: "rgba(46, 125, 50, 0.2)",
        borderColor: "#2e7d32",
        pointBackgroundColor: "#2e7d32",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "#2e7d32",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Beaker className="w-6 h-6" />
        Indicadores Bioquímicos
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left border-b">Indicador</th>
              <th className="p-3 text-left border-b">Valor</th>
              <th className="p-3 text-left border-b">Rango Adecuado</th>
              <th className="p-3 text-left border-b">Riesgo</th>
              <th className="p-3 text-left border-b">Patología Asociada</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border-b">Glucosa (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.glucosa || ""}
                  onChange={(e) => onChange("glucosa", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">70 - 99</td>
              <td className={`p-3 border-b ${evaluations.glucosa?.clase || ""}`}>
                {evaluations.glucosa?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.glucosa?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Hemoglobina Glucosilada (%)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.hba1c || ""}
                  onChange={(e) => onChange("hba1c", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">&lt; 5.7</td>
              <td className={`p-3 border-b ${evaluations.hba1c?.clase || ""}`}>
                {evaluations.hba1c?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.hba1c?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Colesterol Total (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.colesterol || ""}
                  onChange={(e) => onChange("colesterol", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">&lt; 200</td>
              <td className={`p-3 border-b ${evaluations.colesterol?.clase || ""}`}>
                {evaluations.colesterol?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.colesterol?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Triglicéridos (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.trigliceridos || ""}
                  onChange={(e) => onChange("trigliceridos", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">&lt; 150</td>
              <td className={`p-3 border-b ${evaluations.trigliceridos?.clase || ""}`}>
                {evaluations.trigliceridos?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.trigliceridos?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Ácido Úrico (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.acidoUrico || ""}
                  onChange={(e) => onChange("acidoUrico", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">H: 3.4–7.0 / M: 2.4–6.0</td>
              <td className={`p-3 border-b ${evaluations.acidoUrico?.clase || ""}`}>
                {evaluations.acidoUrico?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.acidoUrico?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Creatinina (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.creatinina || ""}
                  onChange={(e) => onChange("creatinina", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">H: 0.7–1.3 / M: 0.6–1.1</td>
              <td className={`p-3 border-b ${evaluations.creatinina?.clase || ""}`}>
                {evaluations.creatinina?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.creatinina?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Urea (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.urea || ""}
                  onChange={(e) => onChange("urea", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">15–45</td>
              <td className={`p-3 border-b ${evaluations.urea?.clase || ""}`}>
                {evaluations.urea?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.urea?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Lípidos (mg/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.lipidos || ""}
                  onChange={(e) => onChange("lipidos", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">Variable</td>
              <td className="p-3 border-b">--</td>
              <td className="p-3 border-b">--</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Hemoglobina (g/dL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.hemoglobina || ""}
                  onChange={(e) => onChange("hemoglobina", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">H: 13.8–17.2 / M: 12.1–15.1</td>
              <td className={`p-3 border-b ${evaluations.hemoglobina?.clase || ""}`}>
                {evaluations.hemoglobina?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.hemoglobina?.patologia || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Plaquetas (x10³/µL)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.plaquetas || ""}
                  onChange={(e) => onChange("plaquetas", parseFloat(e.target.value) || 0)}
                  step="1"
                />
              </td>
              <td className="p-3 border-b">150–450</td>
              <td className={`p-3 border-b ${evaluations.plaquetas?.clase || ""}`}>
                {evaluations.plaquetas?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{evaluations.plaquetas?.patologia || "--"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6 h-80">
        <h4 className="text-center font-semibold mb-2">Indicadores Bioquímicos Principales</h4>
        <Radar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
