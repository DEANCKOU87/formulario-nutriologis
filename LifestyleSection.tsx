import { Lifestyle } from "../types";
import { Activity } from "lucide-react";

interface Props {
  data: Lifestyle;
  onChange: (field: keyof Lifestyle, value: string) => void;
}

export default function LifestyleSection({ data, onChange }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <Activity className="w-6 h-6" />
        Estilo de Vida
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Actividad laboral:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.actividadLaboral}
            onChange={(e) => onChange("actividadLaboral", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="El hogar">El hogar</option>
            <option value="Empleado/a">Empleado/a</option>
            <option value="Estudiante">Estudiante</option>
            <option value="Jubilado">Jubilado</option>
            <option value="Ninguna">Ninguna</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Descripción de la actividad laboral:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.descActividad}
            onChange={(e) => onChange("descActividad", e.target.value)}
            rows={2}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Horario de trabajo y horas trabajadas:</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.horarioTrabajo}
            onChange={(e) => onChange("horarioTrabajo", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Nivel de Estrés:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.nivelEstres}
            onChange={(e) => onChange("nivelEstres", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Sin Estrés">Sin Estrés</option>
            <option value="Ocasional">Ocasional</option>
            <option value="Repetitivo">Repetitivo</option>
            <option value="Crónico">Crónico</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Actividades físicas:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.actividadFisica}
            onChange={(e) => onChange("actividadFisica", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Si">Sí</option>
            <option value="No">No</option>
            <option value="No realizo">No realizo</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Intensidad:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.intensidad}
            onChange={(e) => onChange("intensidad", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Muy ligera">Muy ligera</option>
            <option value="Ligera">Ligera</option>
            <option value="Moderada">Moderada</option>
            <option value="Pesada">Pesada</option>
            <option value="Excepcional">Excepcional</option>
            <option value="No realizó ninguna">No realizó ninguna</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1">Ejercicio (Tipo, Días, Duración):</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.ejercicio}
            onChange={(e) => onChange("ejercicio", e.target.value)}
            rows={2}
          />
        </div>
      </div>
    </div>
  );
}
