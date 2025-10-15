import { DietaryHabits } from "../types";
import { Utensils } from "lucide-react";
import { Pie } from "react-chartjs-2";

interface Props {
  data: DietaryHabits;
  onChange: (field: keyof DietaryHabits, value: string | number) => void;
}

const frequencyOptions = [
  { value: "", label: "Selecciona" },
  { value: "No", label: "No" },
  { value: "Mensual", label: "Mensual" },
  { value: "2 veces por mes", label: "2 veces por mes" },
  { value: "3 veces por mes", label: "3 veces por mes" },
  { value: "Semanal", label: "Semanal" },
  { value: "2 veces por semana", label: "2 veces por semana" },
  { value: "3 veces por semana", label: "3 veces por semana" },
  { value: "4 veces por semana", label: "4 veces por semana" },
  { value: "5 veces por semana", label: "5 veces por semana" },
  { value: "6 veces por semana", label: "6 veces por semana" },
  { value: "Diario", label: "Diario" },
];

export default function DietarySection({ data, onChange }: Props) {
  const desayuno = data.desayuno24.trim() ? 400 : 0;
  const colacionMat = data.colacionMat.trim() ? 150 : 0;
  const comida = data.comida24.trim() ? 600 : 0;
  const colacionVesp = data.colacionVesp.trim() ? 150 : 0;
  const cena = data.cena24.trim() ? 400 : 0;
  const total = desayuno + colacionMat + comida + colacionVesp + cena;

  const chartData = {
    labels: ["Desayuno", "Colación Mat.", "Comida", "Colación Vesp.", "Cena"],
    datasets: [
      {
        data: [desayuno, colacionMat, comida, colacionVesp, cena],
        backgroundColor: ["#4caf50", "#8bc34a", "#cddc39", "#ffeb3b", "#ffc107"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Utensils className="w-6 h-6" />
        Hábitos Dietéticos
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-1">Alimentos no deseados:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.alimentosNoDeseados}
            onChange={(e) => onChange("alimentosNoDeseados", e.target.value)}
            rows={2}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Alimentos que causan malestar:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.alimentosMalestar}
            onChange={(e) => onChange("alimentosMalestar", e.target.value)}
            rows={2}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Alimentos favoritos:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.alimentosFavoritos}
            onChange={(e) => onChange("alimentosFavoritos", e.target.value)}
            rows={2}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">¿Dónde y a qué hora desayunas?</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.desayunoLugar}
            onChange={(e) => onChange("desayunoLugar", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">¿Dónde y a qué hora comes?</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.comidaLugar}
            onChange={(e) => onChange("comidaLugar", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">¿Dónde y a qué hora cenas?</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.cenaLugar}
            onChange={(e) => onChange("cenaLugar", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Suplementos alimenticios:</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.suplementos}
            onChange={(e) => onChange("suplementos", e.target.value)}
            placeholder="0 si no toma"
          />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-green-700 mb-3">Hábitos Tóxicos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-1">Consumo de Cigarro:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent mb-2"
            value={data.cigarroFreq}
            onChange={(e) => onChange("cigarroFreq", e.target.value)}
          >
            {[...frequencyOptions, { value: "Ex fumador", label: "Ex fumador" }].map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.cigarroCant}
            onChange={(e) => onChange("cigarroCant", e.target.value)}
            placeholder="Cantidad"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Consumo de Alcohol:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent mb-2"
            value={data.alcoholFreq}
            onChange={(e) => onChange("alcoholFreq", e.target.value)}
          >
            {[...frequencyOptions, { value: "Ex alcohólico", label: "Ex alcohólico" }].map(
              (opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              )
            )}
          </select>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.alcoholCant}
            onChange={(e) => onChange("alcoholCant", e.target.value)}
            placeholder="Cantidad"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Consumo de Drogas:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent mb-2"
            value={data.drogasFreq}
            onChange={(e) => onChange("drogasFreq", e.target.value)}
          >
            {[...frequencyOptions, { value: "Ex drogadicto", label: "Ex drogadicto" }].map(
              (opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              )
            )}
          </select>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.drogasCant}
            onChange={(e) => onChange("drogasCant", e.target.value)}
            placeholder="Cantidad"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Consumo de Café:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent mb-2"
            value={data.cafeFreq}
            onChange={(e) => onChange("cafeFreq", e.target.value)}
          >
            {frequencyOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.cafeCant}
            onChange={(e) => onChange("cafeCant", e.target.value)}
            placeholder="Cantidad"
          />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-green-700 mb-3">Diario de Actividades</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <input
          type="time"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.horaDuerme}
          onChange={(e) => onChange("horaDuerme", e.target.value)}
          placeholder="Hora que duerme"
        />
        <input
          type="time"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.horaDespierta}
          onChange={(e) => onChange("horaDespierta", e.target.value)}
          placeholder="Hora que despierta"
        />
        <input
          type="number"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.horasSueno || ""}
          onChange={(e) => onChange("horasSueno", parseFloat(e.target.value) || 0)}
          placeholder="Horas de sueño"
          min="0"
          max="24"
          step="0.5"
        />
        <input
          type="number"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.comidasDia || ""}
          onChange={(e) => onChange("comidasDia", parseInt(e.target.value) || 0)}
          placeholder="Comidas al día"
          min="1"
          max="10"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.comidasCasaSem}
          onChange={(e) => onChange("comidasCasaSem", e.target.value)}
          placeholder="Comidas en casa entre semana (horario)"
        />
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.comidasCasaFin}
          onChange={(e) => onChange("comidasCasaFin", e.target.value)}
          placeholder="Comidas en casa fin de semana (horario)"
        />
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.comidasFueraSem}
          onChange={(e) => onChange("comidasFueraSem", e.target.value)}
          placeholder="Comidas fuera entre semana (horario)"
        />
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.comidasFueraFin}
          onChange={(e) => onChange("comidasFueraFin", e.target.value)}
          placeholder="Comidas fuera fin de semana (horario)"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-1">¿En qué horario tiene más hambre?</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.hambreHorario}
            onChange={(e) => onChange("hambreHorario", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Mañana">Mañana</option>
            <option value="Tarde">Tarde</option>
            <option value="Noche">Noche</option>
            <option value="Madrugada">Madrugada</option>
            <option value="Ningún momento">Ningún momento</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">¿Agrega sal a las comidas ya preparadas?</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.salComidas}
            onChange={(e) => onChange("salComidas", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Si">Sí</option>
            <option value="No">No</option>
            <option value="A veces">A veces</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">¿Qué grasa utiliza para cocinar?</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.grasaCocina}
            onChange={(e) => onChange("grasaCocina", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Aceite de Coco">Aceite de Coco</option>
            <option value="Aceite de Oliva">Aceite de Oliva</option>
            <option value="Aceite Vegetal">Aceite Vegetal</option>
            <option value="Margarina">Margarina</option>
            <option value="Mantequilla">Mantequilla</option>
            <option value="Manteca">Manteca</option>
            <option value="Ninguna">Ninguna</option>
          </select>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-green-700 mb-3">Recordatorio de 24 horas</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.desayuno24}
          onChange={(e) => onChange("desayuno24", e.target.value)}
          placeholder="Desayuno (lo que ayer desayunaste)"
          rows={3}
        />
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.colacionMat}
          onChange={(e) => onChange("colacionMat", e.target.value)}
          placeholder="Colación Matutina"
          rows={3}
        />
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.comida24}
          onChange={(e) => onChange("comida24", e.target.value)}
          placeholder="Comida"
          rows={3}
        />
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.colacionVesp}
          onChange={(e) => onChange("colacionVesp", e.target.value)}
          placeholder="Colación Vespertina"
          rows={3}
        />
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
          value={data.cena24}
          onChange={(e) => onChange("cena24", e.target.value)}
          placeholder="Cena"
          rows={3}
        />
      </div>

      <div className="bg-green-50 rounded-lg p-4 mb-6">
        <p className="text-lg">
          <strong>kcal totales del día:</strong> {total > 0 ? total : "--"} kcal
        </p>
      </div>

      <div className="h-80">
        <h4 className="text-center font-semibold mb-2">Distribución de kcal</h4>
        <Pie data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
