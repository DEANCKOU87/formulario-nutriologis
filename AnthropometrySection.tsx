import { Anthropometry } from "../types";
import { Ruler } from "lucide-react";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import * as calc from "../utils/calculations";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Props {
  data: Anthropometry;
  genero: string;
  onChange: (field: keyof Anthropometry, value: number) => void;
}

export default function AnthropometrySection({ data, genero, onChange }: Props) {
  const imc = calc.calcularIMC(data.pesoActual, data.estatura);
  const imcClasif = imc ? calc.clasificarIMC(imc) : "--";
  const tipoCuerpo = calc.calcularTipoCuerpo(data.cCintura, data.cCadera, genero);
  const rcc = calc.calcularRCC(data.cCintura, data.cCadera);
  const agua = calc.calcularAgua(data.pesoActual, genero);
  const pgc = calc.calcularPGC(
    data.cCintura,
    data.cCadera,
    data.cuello,
    data.estatura,
    genero
  );
  const edadMetabolica = imc
    ? calc.calcularEdadMetabolica(data.edad, imc)
    : "--";
  const mlg = calc.calcularMLG(data.pesoActual, pgc);
  const kcalData = calc.calcularKcal(
    data.pesoActual,
    data.estatura,
    data.edad,
    genero
  );
  const fibra = calc.calcularFibra(data.pesoActual);
  const relMuneca = calc.calcularRelMuneca(data.estatura, data.muneca);
  const relCuello = calc.calcularRelCuello(data.estatura, data.cuello);

  const pesoChartData = {
    labels: ["Habitual", "Actual"],
    datasets: [
      {
        label: "Peso (kg)",
        data: [data.pesoHabitual, data.pesoActual],
        borderColor: "#2e7d32",
        backgroundColor: "rgba(46, 125, 50, 0.1)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const imcChartData = {
    labels: ["Bajo peso", "Normal", "Sobrepeso", "Obesidad"],
    datasets: [
      {
        label: "IMC",
        data: [
          imc && imc < 18.5 ? imc : 0,
          imc && imc >= 18.5 && imc < 25 ? imc : 0,
          imc && imc >= 25 && imc < 30 ? imc : 0,
          imc && imc >= 30 ? imc : 0,
        ],
        backgroundColor: ["#ff9800", "#4caf50", "#ffc107", "#f44336"],
      },
    ],
  };

  const pgcNum = pgc !== "--" ? parseFloat(pgc) : 0;
  const pgcChartData = {
    labels: ["Grasa Corporal", "Masa Libre"],
    datasets: [
      {
        data: [pgcNum, 100 - pgcNum],
        backgroundColor: ["#f44336", "#4caf50"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Ruler className="w-6 h-6" />
        Antropometría
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <input
          type="number"
          placeholder="Edad (años)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.edad || ""}
          onChange={(e) => onChange("edad", parseFloat(e.target.value) || 0)}
          step="1"
          min="0"
        />
        <input
          type="number"
          placeholder="Peso Actual (kg)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.pesoActual || ""}
          onChange={(e) => onChange("pesoActual", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Peso Habitual (kg)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.pesoHabitual || ""}
          onChange={(e) => onChange("pesoHabitual", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Estatura (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.estatura || ""}
          onChange={(e) => onChange("estatura", parseFloat(e.target.value) || 0)}
          step="1"
          min="0"
        />
        <input
          type="number"
          placeholder="Circunferencia de Brazo (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.cBrazo || ""}
          onChange={(e) => onChange("cBrazo", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Circunferencia de Cintura (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.cCintura || ""}
          onChange={(e) => onChange("cCintura", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Circunferencia de Cadera (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.cCadera || ""}
          onChange={(e) => onChange("cCadera", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Circunferencia Abdominal (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.cAbdominal || ""}
          onChange={(e) => onChange("cAbdominal", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Muñeca (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.muneca || ""}
          onChange={(e) => onChange("muneca", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
        <input
          type="number"
          placeholder="Cuello (cm)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.cuello || ""}
          onChange={(e) => onChange("cuello", parseFloat(e.target.value) || 0)}
          step="0.1"
          min="0"
        />
      </div>

      <div className="bg-green-50 rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold text-green-700 mb-3">Cálculos Automáticos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <p><strong>IMC:</strong> {imc || "--"} ({imcClasif})</p>
          <p><strong>Tipo de Cuerpo:</strong> {tipoCuerpo}</p>
          <p><strong>Relación Cintura-Cadera:</strong> {rcc}</p>
          <p><strong>Agua Recomendada:</strong> {agua} litros/día</p>
          <p><strong>PGC:</strong> {pgc}%</p>
          <p><strong>Edad Metabólica:</strong> {edadMetabolica} años</p>
          <p><strong>Masa Libre de Grasa:</strong> {mlg} kg</p>
          <p><strong>kcal Requeridas:</strong> {kcalData.kcal} kcal/día</p>
          <p className="md:col-span-2"><strong>Déficit:</strong> {kcalData.deficit}</p>
          <p><strong>Fibra Total Requerida:</strong> {fibra} g/día</p>
          <p><strong>Relación Muñeca:</strong> {relMuneca}</p>
          <p><strong>Relación Cuello:</strong> {relCuello}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-64">
          <h4 className="text-center font-semibold mb-2">Evolución de Peso</h4>
          <Line data={pesoChartData} options={chartOptions} />
        </div>
        <div className="h-64">
          <h4 className="text-center font-semibold mb-2">Clasificación IMC</h4>
          <Bar data={imcChartData} options={chartOptions} />
        </div>
        <div className="h-64">
          <h4 className="text-center font-semibold mb-2">Composición Corporal</h4>
          <Doughnut
            data={pgcChartData}
            options={{ ...chartOptions, plugins: { legend: { display: true, position: "bottom" } } }}
          />
        </div>
      </div>
    </div>
  );
}
