import { useState, useRef } from "react";
import { FileDown, Moon, Sun } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import PatientDataSection from "./components/PatientDataSection";
import AnthropometrySection from "./components/AnthropometrySection";
import BiochemicalSection from "./components/BiochemicalSection";
import ClinicalSection from "./components/ClinicalSection";
import HealthSection from "./components/HealthSection";
import FamilyHistorySection from "./components/FamilyHistorySection";
import LifestyleSection from "./components/LifestyleSection";
import DietarySection from "./components/DietarySection";
import type {
  PatientData,
  Anthropometry,
  BiochemicalData,
  ClinicalData,
  HealthData,
  FamilyHistory,
  Lifestyle,
  DietaryHabits,
} from "./types";

function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "enabled"
  );
  const contentRef = useRef<HTMLDivElement>(null);

  const [patientData, setPatientData] = useState<PatientData>({
    fechaConsulta: new Date().toISOString().split("T")[0],
    nombreCompleto: "",
    escolaridad: "",
    whatsapp: "",
    direccion: "",
    estado: "",
    ciudad: "",
    genero: "",
    fechaNacimiento: "",
    tipoSangre: "",
    cirugias: "",
    alergias: "",
    diagnosticoPrevio: "",
    terapeuticaPeso: "",
  });

  const [anthropometry, setAnthropometry] = useState<Anthropometry>({
    edad: 0,
    pesoActual: 0,
    pesoHabitual: 0,
    estatura: 0,
    cBrazo: 0,
    cCintura: 0,
    cCadera: 0,
    cAbdominal: 0,
    muneca: 0,
    cuello: 0,
  });

  const [biochemical, setBiochemical] = useState<BiochemicalData>({
    glucosa: 0,
    hba1c: 0,
    colesterol: 0,
    trigliceridos: 0,
    acidoUrico: 0,
    creatinina: 0,
    urea: 0,
    lipidos: 0,
    hemoglobina: 0,
    plaquetas: 0,
  });

  const [clinical, setClinical] = useState<ClinicalData>({
    paSistolica: 0,
    paDiastolica: 0,
    fc: 0,
    fr: 0,
    temp: 0,
  });

  const [health, setHealth] = useState<HealthData>({
    digestivos: [],
    enfermedades: [],
    tomaMedicamentos: "",
    medicamentosLista: "",
    medicamentosActuales: [],
    observaciones: "",
  });

  const [familyHistory, setFamilyHistory] = useState<FamilyHistory>({});

  const [lifestyle, setLifestyle] = useState<Lifestyle>({
    actividadLaboral: "",
    descActividad: "",
    horarioTrabajo: "",
    nivelEstres: "",
    actividadFisica: "",
    intensidad: "",
    ejercicio: "",
  });

  const [dietary, setDietary] = useState<DietaryHabits>({
    alimentosNoDeseados: "",
    alimentosMalestar: "",
    alimentosFavoritos: "",
    desayunoLugar: "",
    comidaLugar: "",
    cenaLugar: "",
    suplementos: "",
    cigarroFreq: "",
    cigarroCant: "",
    alcoholFreq: "",
    alcoholCant: "",
    drogasFreq: "",
    drogasCant: "",
    cafeFreq: "",
    cafeCant: "",
    horaDuerme: "",
    horaDespierta: "",
    horasSueno: 0,
    comidasDia: 0,
    comidasCasaSem: "",
    comidasCasaFin: "",
    comidasFueraSem: "",
    comidasFueraFin: "",
    hambreHorario: "",
    salComidas: "",
    grasaCocina: "",
    desayuno24: "",
    colacionMat: "",
    comida24: "",
    colacionVesp: "",
    cena24: "",
  });

  const [metaObjetivos, setMetaObjetivos] = useState("");

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", !darkMode ? "enabled" : "disabled");
  };

  const generatePDF = async () => {
    if (!contentRef.current) return;

    const element = contentRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/jpeg", 0.98);

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 10;

    pdf.addImage(
      imgData,
      "JPEG",
      imgX,
      imgY,
      imgWidth * ratio,
      imgHeight * ratio
    );
    pdf.save("Historia_Clinica_Nutricional.pdf");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <header className="bg-blue-900 text-white py-6 px-4 sticky top-0 z-50 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold">
                Historia Clínica Nutricional
              </h1>
              <p className="text-sm md:text-base italic mt-1">
                Tu energía empieza en lo que eliges. Favor de llenarlo y
                cualquier duda estoy a sus órdenes
              </p>
            </div>
            <button
              onClick={toggleDarkMode}
              className="ml-4 p-2 rounded-full hover:bg-blue-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto p-4" ref={contentRef}>
          <form onSubmit={(e) => e.preventDefault()}>
            <PatientDataSection
              data={patientData}
              onChange={(field, value) =>
                setPatientData({ ...patientData, [field]: value })
              }
            />

            <AnthropometrySection
              data={anthropometry}
              genero={patientData.genero}
              onChange={(field, value) =>
                setAnthropometry({ ...anthropometry, [field]: value })
              }
            />

            <BiochemicalSection
              data={biochemical}
              genero={patientData.genero}
              onChange={(field, value) =>
                setBiochemical({ ...biochemical, [field]: value })
              }
            />

            <ClinicalSection
              data={clinical}
              onChange={(field, value) =>
                setClinical({ ...clinical, [field]: value })
              }
            />

            <HealthSection
              data={health}
              onDigestivosChange={(values) =>
                setHealth({ ...health, digestivos: values })
              }
              onEnfermedadesChange={(values) =>
                setHealth({ ...health, enfermedades: values })
              }
              onMedicamentosActualesChange={(values) =>
                setHealth({ ...health, medicamentosActuales: values })
              }
              onFieldChange={(field, value) =>
                setHealth({ ...health, [field]: value })
              }
            />

            <FamilyHistorySection
              data={familyHistory}
              onChange={(field, value) =>
                setFamilyHistory({ ...familyHistory, [field]: value })
              }
            />

            <LifestyleSection
              data={lifestyle}
              onChange={(field, value) =>
                setLifestyle({ ...lifestyle, [field]: value })
              }
            />

            <DietarySection
              data={dietary}
              onChange={(field, value) =>
                setDietary({ ...dietary, [field]: value })
              }
            />

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
              <h2 className="text-2xl font-semibold text-green-700 dark:text-green-400 border-b-2 border-green-500 pb-2 mb-4">
                Meta u Objetivos
              </h2>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                value={metaObjetivos}
                onChange={(e) => setMetaObjetivos(e.target.value)}
                rows={4}
                placeholder="Describe tu meta u objetivos..."
              />
            </div>

            <div className="text-center mb-8">
              <button
                type="button"
                onClick={generatePDF}
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
              >
                <FileDown className="w-5 h-5" />
                Generar PDF
              </button>
            </div>
          </form>
        </div>

        <footer className="text-center py-6 text-gray-600 dark:text-gray-400 italic">
          <p>L.N.A. Laura Jaime G — lnlaujg@gmail.com</p>
          <p className="mt-1">Tu energía empieza en lo que eliges.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
