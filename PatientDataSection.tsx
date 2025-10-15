import { PatientData } from "../types";
import { User } from "lucide-react";

interface Props {
  data: PatientData;
  onChange: (field: keyof PatientData, value: string) => void;
}

const MEXICAN_STATES = [
  "Aguascalientes", "Baja California", "Baja California Sur", "Campeche",
  "Chiapas", "Chihuahua", "Coahuila", "Colima", "Durango", "Guanajuato",
  "Guerrero", "Hidalgo", "Jalisco", "México", "Michoacán", "Morelos",
  "Nayarit", "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo",
  "San Luis Potosí", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas",
  "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas", "Ciudad de México"
];

export default function PatientDataSection({ data, onChange }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-green-700 border-b-2 border-green-500 pb-2 mb-4 flex items-center gap-2">
        <User className="w-6 h-6" />
        Datos del Paciente
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Fecha de Consulta:</label>
          <input
            type="date"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.fechaConsulta}
            onChange={(e) => onChange("fechaConsulta", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Nombre Completo:</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.nombreCompleto}
            onChange={(e) => onChange("nombreCompleto", e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Escolaridad:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.escolaridad}
            onChange={(e) => onChange("escolaridad", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Sin Estudios">Sin Estudios</option>
            <option value="Primaria">Primaria</option>
            <option value="Secundaria">Secundaria</option>
            <option value="Preparatoria">Preparatoria</option>
            <option value="Licenciatura">Licenciatura</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">WhatsApp (sin código de país):</label>
          <input
            type="tel"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.whatsapp}
            onChange={(e) => onChange("whatsapp", e.target.value)}
            pattern="[0-9]{10}"
            maxLength={10}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Dirección (Calle, número, colonia):</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.direccion}
            onChange={(e) => onChange("direccion", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Estado:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.estado}
            onChange={(e) => onChange("estado", e.target.value)}
            required
          >
            <option value="">Selecciona un estado</option>
            {MEXICAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Ciudad:</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.ciudad}
            onChange={(e) => onChange("ciudad", e.target.value)}
            placeholder="Escribe tu ciudad"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Género:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.genero}
            onChange={(e) => onChange("genero", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Prefiero no decirlo">Prefiero no decirlo</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Fecha de Nacimiento:</label>
          <input
            type="date"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.fechaNacimiento}
            onChange={(e) => onChange("fechaNacimiento", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Tipo de Sangre:</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.tipoSangre}
            onChange={(e) => onChange("tipoSangre", e.target.value)}
          >
            <option value="">Selecciona</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1">Cirugías realizadas:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.cirugias}
            onChange={(e) => onChange("cirugias", e.target.value)}
            rows={2}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1">Alergias (alimentarias, medicamentosas, etc.):</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.alergias}
            onChange={(e) => onChange("alergias", e.target.value)}
            rows={2}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1">Diagnóstico Previo:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.diagnosticoPrevio}
            onChange={(e) => onChange("diagnosticoPrevio", e.target.value)}
            rows={2}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1">Terapéutica previa para control de peso:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={data.terapeuticaPeso}
            onChange={(e) => onChange("terapeuticaPeso", e.target.value)}
            rows={2}
          />
        </div>
      </div>
    </div>
  );
}
