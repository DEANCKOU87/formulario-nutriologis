import { ClinicalData } from "../types";
import { Heart } from "lucide-react";
import { Bar } from "react-chartjs-2";
import * as calc from "../utils/calculations";

interface Props {
  data: ClinicalData;
  onChange: (field: keyof ClinicalData, value: number) => void;
}

export default function ClinicalSection({ data, onChange }: Props) {
  const paEval =
    data.paSistolica && data.paDiastolica
      ? calc.evaluarPresionArterial(data.paSistolica, data.paDiastolica)
      : null;
  const fcEval = data.fc ? calc.evaluarFrecuenciaCardiaca(data.fc) : null;
  const frEval = data.fr ? calc.evaluarFrecuenciaRespiratoria(data.fr) : null;
  const tempEval = data.temp ? calc.evaluarTemperatura(data.temp) : null;

  const chartData = {
    labels: ["PA Sistólica", "FC", "FR", "Temp"],
    datasets: [
      {
        label: "Valores Clínicos",
        data: [data.paSistolica || 0, data.fc || 0, data.fr || 0, data.temp || 0],
        backgroundColor: [
          paEval?.clase === "risk-red"
            ? "#f44336"
            : paEval?.clase === "risk-yellow"
            ? "#ffc107"
            : "#4caf50",
          fcEval?.clase === "risk-red" ? "#f44336" : "#4caf50",
          frEval?.clase === "risk-red" ? "#f44336" : "#4caf50",
          tempEval?.clase === "risk-red"
            ? "#f44336"
            : tempEval?.clase === "risk-yellow"
            ? "#ffc107"
            : "#4caf50",
        ],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Heart className="w-6 h-6" />
        Indicadores Clínicos
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left border-b">Indicador</th>
              <th className="p-3 text-left border-b">Valor</th>
              <th className="p-3 text-left border-b">Rango Adecuado</th>
              <th className="p-3 text-left border-b">Riesgo</th>
              <th className="p-3 text-left border-b">Efectos en el Cuerpo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border-b">Presión Arterial (mmHg)</td>
              <td className="p-3 border-b">
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Sistólica"
                    className="w-1/2 px-2 py-1 border border-gray-300 rounded"
                    value={data.paSistolica || ""}
                    onChange={(e) =>
                      onChange("paSistolica", parseFloat(e.target.value) || 0)
                    }
                  />
                  <input
                    type="number"
                    placeholder="Diastólica"
                    className="w-1/2 px-2 py-1 border border-gray-300 rounded"
                    value={data.paDiastolica || ""}
                    onChange={(e) =>
                      onChange("paDiastolica", parseFloat(e.target.value) || 0)
                    }
                  />
                </div>
              </td>
              <td className="p-3 border-b">&lt;120 / &lt;80</td>
              <td className={`p-3 border-b ${paEval?.clase || ""}`}>
                {paEval?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{paEval?.efectos || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Frecuencia Cardíaca (lpm)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.fc || ""}
                  onChange={(e) => onChange("fc", parseFloat(e.target.value) || 0)}
                />
              </td>
              <td className="p-3 border-b">60–100</td>
              <td className={`p-3 border-b ${fcEval?.clase || ""}`}>
                {fcEval?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{fcEval?.efectos || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Frecuencia Respiratoria (rpm)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.fr || ""}
                  onChange={(e) => onChange("fr", parseFloat(e.target.value) || 0)}
                />
              </td>
              <td className="p-3 border-b">12–20</td>
              <td className={`p-3 border-b ${frEval?.clase || ""}`}>
                {frEval?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{frEval?.efectos || "--"}</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Temperatura (°C)</td>
              <td className="p-3 border-b">
                <input
                  type="number"
                  className="w-full px-2 py-1 border border-gray-300 rounded"
                  value={data.temp || ""}
                  onChange={(e) => onChange("temp", parseFloat(e.target.value) || 0)}
                  step="0.1"
                />
              </td>
              <td className="p-3 border-b">36.1–37.2</td>
              <td className={`p-3 border-b ${tempEval?.clase || ""}`}>
                {tempEval?.riesgo || "--"}
              </td>
              <td className="p-3 border-b">{tempEval?.efectos || "--"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6 h-80">
        <h4 className="text-center font-semibold mb-2">Valores Clínicos</h4>
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
