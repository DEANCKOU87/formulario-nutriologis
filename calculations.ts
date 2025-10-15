export const calcularIMC = (peso: number, estatura: number): number | null => {
  if (!peso || !estatura) return null;
  const alturaM = estatura / 100;
  return parseFloat((peso / (alturaM * alturaM)).toFixed(1));
};

export const clasificarIMC = (imc: number): string => {
  if (imc < 18.5) return "Bajo peso";
  if (imc < 25) return "Normal";
  if (imc < 30) return "Sobrepeso";
  return "Obesidad";
};

export const calcularTipoCuerpo = (
  cintura: number,
  cadera: number,
  genero: string
): string => {
  if (!cintura || !cadera) return "--";
  const rcc = cintura / cadera;
  if (genero === "Femenino") {
    return rcc > 0.85 ? "Androide (manzana)" : "Ginecoide (pera)";
  } else if (genero === "Masculino") {
    return rcc > 0.9 ? "Androide (manzana)" : "Ginecoide (pera)";
  }
  return "--";
};

export const calcularAgua = (peso: number, genero: string): string => {
  if (!peso) return "--";
  const factor = genero === "Femenino" ? 0.03 : 0.04;
  return (peso * factor).toFixed(1);
};

export const calcularPGC = (
  cintura: number,
  cadera: number,
  cuello: number,
  estatura: number,
  genero: string
): string => {
  if (!cintura || !cadera || !cuello || !estatura) return "--";
  let pgc: number;
  if (genero === "Femenino") {
    pgc =
      163.205 * Math.log10(cintura + cadera - cuello) -
      97.684 * Math.log10(estatura) -
      78.387;
  } else {
    pgc =
      86.01 * Math.log10(cintura - cuello) -
      70.041 * Math.log10(estatura) +
      36.76;
  }
  return pgc > 0 ? pgc.toFixed(1) : "--";
};

export const calcularMLG = (peso: number, pgc: string): string => {
  if (pgc === "--" || !peso) return "--";
  const grasa = (peso * parseFloat(pgc)) / 100;
  return (peso - grasa).toFixed(1);
};

export const calcularKcal = (
  peso: number,
  estatura: number,
  edad: number,
  genero: string
): { kcal: string; deficit: string } => {
  if (!peso || !estatura || !edad)
    return { kcal: "--", deficit: "--" };
  let tmb =
    genero === "Masculino"
      ? 10 * peso + 6.25 * estatura - 5 * edad + 5
      : 10 * peso + 6.25 * estatura - 5 * edad - 161;
  const kcal = Math.round(tmb * 1.375);
  const deficit =
    kcal > 2000 ? "Sí, se requiere déficit calórico" : "No se requiere déficit";
  return { kcal: kcal.toString(), deficit };
};

export const calcularFibra = (peso: number): string => {
  if (!peso) return "--";
  return Math.round(peso * 0.5).toString();
};

export const calcularEdadMetabolica = (edad: number, imc: number): string => {
  if (!edad) return "--";
  const ajuste = imc > 25 ? 5 : imc < 18.5 ? -2 : 0;
  return (edad + ajuste).toString();
};

export const calcularRCC = (cintura: number, cadera: number): string => {
  if (!cintura || !cadera) return "--";
  return (cintura / cadera).toFixed(2);
};

export const calcularRelMuneca = (estatura: number, muneca: number): string => {
  if (!estatura || !muneca) return "--";
  return (estatura / muneca).toFixed(1);
};

export const calcularRelCuello = (estatura: number, cuello: number): string => {
  if (!estatura || !cuello) return "--";
  return (estatura / cuello).toFixed(1);
};

export interface BiochemicalEvaluation {
  riesgo: string;
  patologia: string;
  clase: string;
}

export const evaluarGlucosa = (valor: number): BiochemicalEvaluation => {
  if (valor < 70)
    return { riesgo: "Bajo", patologia: "Hipoglucemia", clase: "risk-red" };
  if (valor <= 99) return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  if (valor <= 125)
    return {
      riesgo: "Prediabetes",
      patologia: "Riesgo de diabetes",
      clase: "risk-yellow",
    };
  return { riesgo: "Alto", patologia: "Diabetes", clase: "risk-red" };
};

export const evaluarHbA1c = (valor: number): BiochemicalEvaluation => {
  if (valor < 5.7)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  if (valor <= 6.4)
    return {
      riesgo: "Prediabetes",
      patologia: "Riesgo de diabetes",
      clase: "risk-yellow",
    };
  return { riesgo: "Alto", patologia: "Diabetes", clase: "risk-red" };
};

export const evaluarColesterol = (valor: number): BiochemicalEvaluation => {
  if (valor < 200)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  if (valor <= 239)
    return {
      riesgo: "Límite alto",
      patologia: "Riesgo cardiovascular",
      clase: "risk-yellow",
    };
  return {
    riesgo: "Alto",
    patologia: "Hipercolesterolemia",
    clase: "risk-red",
  };
};

export const evaluarTrigliceridos = (valor: number): BiochemicalEvaluation => {
  if (valor < 150)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  if (valor <= 199)
    return {
      riesgo: "Límite alto",
      patologia: "Riesgo cardiovascular",
      clase: "risk-yellow",
    };
  if (valor <= 499)
    return {
      riesgo: "Alto",
      patologia: "Hipertrigliceridemia",
      clase: "risk-red",
    };
  return { riesgo: "Muy alto", patologia: "Pancreatitis", clase: "risk-red" };
};

export const evaluarAcidoUrico = (
  valor: number,
  genero: string
): BiochemicalEvaluation => {
  const rangoBajo = genero === "Femenino" ? 2.4 : 3.4;
  const rangoAlto = genero === "Femenino" ? 6.0 : 7.0;
  if (valor < rangoBajo)
    return {
      riesgo: "Bajo",
      patologia: "Posible deficiencia",
      clase: "risk-yellow",
    };
  if (valor <= rangoAlto)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  return {
    riesgo: "Alto",
    patologia: "Gota o cálculos renales",
    clase: "risk-red",
  };
};

export const evaluarCreatinina = (
  valor: number,
  genero: string
): BiochemicalEvaluation => {
  const rangoBajo = genero === "Femenino" ? 0.6 : 0.7;
  const rangoAlto = genero === "Femenino" ? 1.1 : 1.3;
  if (valor < rangoBajo)
    return {
      riesgo: "Bajo",
      patologia: "Posible baja masa muscular",
      clase: "risk-yellow",
    };
  if (valor <= rangoAlto)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  return {
    riesgo: "Alto",
    patologia: "Insuficiencia renal",
    clase: "risk-red",
  };
};

export const evaluarUrea = (valor: number): BiochemicalEvaluation => {
  if (valor < 15)
    return {
      riesgo: "Bajo",
      patologia: "Desnutrición o daño hepático",
      clase: "risk-yellow",
    };
  if (valor <= 45)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  return {
    riesgo: "Alto",
    patologia: "Insuficiencia renal",
    clase: "risk-red",
  };
};

export const evaluarHemoglobina = (
  valor: number,
  genero: string
): BiochemicalEvaluation => {
  const rangoBajo = genero === "Femenino" ? 12.1 : 13.8;
  const rangoAlto = genero === "Femenino" ? 15.1 : 17.2;
  if (valor < rangoBajo)
    return { riesgo: "Bajo", patologia: "Anemia", clase: "risk-red" };
  if (valor <= rangoAlto)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  return { riesgo: "Alto", patologia: "Policitemia", clase: "risk-yellow" };
};

export const evaluarPlaquetas = (valor: number): BiochemicalEvaluation => {
  if (valor < 150)
    return {
      riesgo: "Bajo",
      patologia: "Riesgo de sangrado",
      clase: "risk-red",
    };
  if (valor <= 450)
    return { riesgo: "Normal", patologia: "", clase: "risk-green" };
  return {
    riesgo: "Alto",
    patologia: "Riesgo de trombosis",
    clase: "risk-red",
  };
};

export interface ClinicalEvaluation {
  riesgo: string;
  efectos: string;
  clase: string;
}

export const evaluarPresionArterial = (
  sistolica: number,
  diastolica: number
): ClinicalEvaluation => {
  if (sistolica < 90 || diastolica < 60)
    return {
      riesgo: "Hipotensión",
      efectos: "Mareo, fatiga",
      clase: "risk-red",
    };
  if (sistolica < 120 && diastolica < 80)
    return {
      riesgo: "Normal",
      efectos: "Salud cardiovascular óptima",
      clase: "risk-green",
    };
  if (sistolica < 130 && diastolica < 85)
    return {
      riesgo: "Elevada",
      efectos: "Riesgo aumentado",
      clase: "risk-yellow",
    };
  if (sistolica < 140 || diastolica < 90)
    return {
      riesgo: "Hipertensión Grado 1",
      efectos: "Daño vascular progresivo",
      clase: "risk-red",
    };
  return {
    riesgo: "Hipertensión Grado 2+",
    efectos: "Riesgo alto de infarto o ACV",
    clase: "risk-red",
  };
};

export const evaluarFrecuenciaCardiaca = (valor: number): ClinicalEvaluation => {
  if (valor < 60)
    return {
      riesgo: "Bradycardia",
      efectos: "Fatiga, mareo",
      clase: "risk-red",
    };
  if (valor <= 100)
    return {
      riesgo: "Normal",
      efectos: "Función cardíaca adecuada",
      clase: "risk-green",
    };
  return {
    riesgo: "Taquicardia",
    efectos: "Ansiedad, palpitaciones",
    clase: "risk-red",
  };
};

export const evaluarFrecuenciaRespiratoria = (
  valor: number
): ClinicalEvaluation => {
  if (valor < 12)
    return { riesgo: "Bradipnea", efectos: "Hipoxia", clase: "risk-red" };
  if (valor <= 20)
    return {
      riesgo: "Normal",
      efectos: "Ventilación adecuada",
      clase: "risk-green",
    };
  return {
    riesgo: "Taquipnea",
    efectos: "Ansiedad, acidosis",
    clase: "risk-red",
  };
};

export const evaluarTemperatura = (valor: number): ClinicalEvaluation => {
  if (valor < 36.1)
    return {
      riesgo: "Hipotermia",
      efectos: "Escalofríos, confusión",
      clase: "risk-red",
    };
  if (valor <= 37.2)
    return {
      riesgo: "Normal",
      efectos: "Termorregulación estable",
      clase: "risk-green",
    };
  if (valor <= 38)
    return {
      riesgo: "Fiebre leve",
      efectos: "Infección posible",
      clase: "risk-yellow",
    };
  return {
    riesgo: "Fiebre alta",
    efectos: "Riesgo de convulsiones",
    clase: "risk-red",
  };
};
