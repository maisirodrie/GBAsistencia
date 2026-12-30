export const REGLAS_GRACIE_BARRA = {
    ADULTOS: {
        'Branca': {
            tramos: {
                0: { dias: 30, clases: 8, meses: 1 },    // G0 -> G1 (1 mes)
                1: { dias: 30, clases: 8, meses: 1 },    // G1 -> G2 (1 mes)
                2: { dias: 60, clases: 16, meses: 2 },   // G2 -> G3 (2 meses)
                3: { dias: 122, clases: 32, meses: 4 },  // G3 -> G4 (4 meses)
                4: { dias: 122, clases: 32, meses: 4 }   // G4 -> Azul (4 meses)
            }
        },
        'Azul': {
            tramos: {
                0: { dias: 122, clases: 32, meses: 4 },  // G0 -> G1 (4 meses)
                1: { dias: 152, clases: 40, meses: 5 },  // G1 -> G2 (5 meses)
                2: { dias: 152, clases: 40, meses: 5 },  // G2 -> G3 (5 meses)
                3: { dias: 152, clases: 40, meses: 5 },  // G3 -> G4 (5 meses)
                4: { dias: 152, clases: 40, meses: 5 }   // G4 -> Morado (5 meses)
            }
        },
        'Roxa': {
            tramos: {
                0: { dias: 91, clases: 24, meses: 3 },   // G0 -> G1 (3 meses)
                1: { dias: 91, clases: 24, meses: 3 },   // G1 -> G2 (3 meses)
                2: { dias: 122, clases: 32, meses: 4 },  // G2 -> G3 (4 meses)
                3: { dias: 122, clases: 32, meses: 4 },  // G3 -> G4 (4 meses)
                4: { dias: 122, clases: 32, meses: 4 }   // G4 -> Marrón (4 meses)
            }
        },
        'Marrom': {
            tramos: {
                0: { dias: 91, clases: 24, meses: 3 },   // G0 -> G1 (3 meses)
                1: { dias: 91, clases: 24, meses: 3 },   // G1 -> G2 (3 meses)
                2: { dias: 122, clases: 32, meses: 4 },  // G2 -> G3 (4 meses)
                3: { dias: 122, clases: 32, meses: 4 },  // G3 -> G4 (4 meses)
                4: { dias: 122, clases: 32, meses: 4 }   // G4 -> Negro (4 meses)
            }
        },
        'Preta': {
            defaultTramo: { dias: 1095, clases: 300, meses: 36 } // Preta (3 años)
        }
    },
    KIDS: {
        defaultTramo: { dias: 122, clases: 32, meses: 4 },
        cinturones: {
            'Cinza e Branca': { edadMin: 4, edadMax: 15, grupo: 'Grupo Gris (Cinza)' },
            'Cinza': { edadMin: 4, edadMax: 15, grupo: 'Grupo Gris (Cinza)' },
            'Cinza e Preta': { edadMin: 4, edadMax: 15, grupo: 'Grupo Gris (Cinza)' },
            'Amarela e Branca': { edadMin: 7, edadMax: 15, grupo: 'Grupo Amarillo (Amarelo)' },
            'Amarela': { edadMin: 7, edadMax: 15, grupo: 'Grupo Amarillo (Amarelo)' },
            'Amarela e Preta': { edadMin: 7, edadMax: 15, grupo: 'Grupo Amarillo (Amarelo)' },
            'Laranja e Branca': { edadMin: 10, edadMax: 15, grupo: 'Grupo Naranja (Laranja)' },
            'Laranja': { edadMin: 10, edadMax: 15, grupo: 'Grupo Naranja (Laranja)' },
            'Laranja e Preta': { edadMin: 10, edadMax: 15, grupo: 'Grupo Naranja (Laranja)' },
            'Verde e Branca': { edadMin: 13, edadMax: 15, grupo: 'Grupo Verde' },
            'Verde': { edadMin: 13, edadMax: 15, grupo: 'Grupo Verde' },
            'Verde e Preta': { edadMin: 13, edadMax: 15, grupo: 'Grupo Verde' },
            'Branca': { edadMin: 4, edadMax: 15, grupo: 'Blanco Kids' }
        }
    }
};

export const EDADES_MINIMAS = {
    'Azul': 18,
    'Roxa': 16,
    'Marrom': 18,
    'Preta': 19
};

export const getFechaInicioFaja = (alumno) => {
    if (!alumno) return new Date();
    
    const currentFaja = alumno.faja || 'Branca';
    const history = alumno.historicoGraduaciones || [];
    
    // 1. Look for the first history entry that has the current belt.
    const currentBeltEntries = history.filter(h => h.faja === currentFaja);
    if (currentBeltEntries.length > 0) {
        const sorted = [...currentBeltEntries].sort((a, b) => new Date(a.fechaClasePromocion) - new Date(b.fechaClasePromocion));
        const firstEntry = sorted[0];
        // If this entry represents reaching Grado 0 or transitioning from another belt,
        // `fechaClasePromocion` is the date they got this belt (`ultimaGraduacion` stores the *previous* belt date for reverts).
        if (firstEntry.grado === 0 || (firstEntry.fajaAnterior && firstEntry.fajaAnterior !== currentFaja)) {
            if (firstEntry.fechaClasePromocion) {
                return new Date(firstEntry.fechaClasePromocion);
            }
        }
        if (firstEntry.ultimaGraduacion) {
            return new Date(firstEntry.ultimaGraduacion);
        }
        if (firstEntry.fechaClasePromocion) {
            return new Date(firstEntry.fechaClasePromocion);
        }
    }
    
    // 2. If we don't find it, look for the last entry of a different belt.
    // The `fechaClasePromocion` of that entry is the promotion date to the current belt.
    if (history.length > 0) {
        const sortedDiff = history
            .filter(h => h.faja !== currentFaja)
            .sort((a, b) => new Date(b.fechaClasePromocion) - new Date(a.fechaClasePromocion));
        if (sortedDiff.length > 0 && sortedDiff[0].fechaClasePromocion) {
            return new Date(sortedDiff[0].fechaClasePromocion);
        }
    }
    
    // 3. Fallback: Find the oldest between createdAt and the oldest attendance
    const created = alumno.createdAt ? new Date(alumno.createdAt) : new Date();
    if (alumno.asistencias && alumno.asistencias.length > 0) {
        const dates = alumno.asistencias.map(a => new Date(a).getTime());
        const oldestAttendance = new Date(Math.min(...dates));
        if (oldestAttendance < created) {
            return oldestAttendance;
        }
    }
    
    return created;
};

export const getFechaUltimoGrado = (alumno) => {
    if (!alumno) return new Date();
    return new Date(alumno.ultimaGraduacion || alumno.createdAt || new Date());
};

export const getMetaBaseObligatoria = (faja, grado) => {
    let key = faja || 'Branca';
    if (typeof key === 'string') {
        key = key.trim();
        key = key.charAt(0).toUpperCase() + key.slice(1).toLowerCase();
    }
    if (key === 'Blanco') key = 'Branca';
    if (key === 'Morado') key = 'Roxa';
    if (key === 'Marron') key = 'Marrom';
    if (key === 'Negra') key = 'Preta';

    const gNum = Number(grado) || 0;
    
    if (gNum === 0) return 0;

    if (key === 'Branca') {
        if (gNum === 1) return 32;
        if (gNum === 2) return 72;
        if (gNum === 3) return 112;
        if (gNum === 4) return 152;
    } else if (['Azul', 'Roxa', 'Marrom'].includes(key)) {
        if (gNum === 1) return 120;
        if (gNum === 2) return 180;
        if (gNum === 3) return 240;
        if (gNum === 4) return 300;
    }
    
    return 0;
};

export const evaluarGraduacion = ({
    cinturon_actual,
    grado_actual,
    fecha_ultimo_grado,
    fecha_inicio_faja,
    fecha_nacimiento,
    asistencias,
    frecuencia_semanal,
    permanencia_manual,
    clases_para_graduacion,
    dias_para_graduacion,
    clases_tramo_manual
}) => {
    const hoy = new Date();
    const nac = fecha_nacimiento ? new Date(fecha_nacimiento) : new Date(hoy.getFullYear() - 20, 0, 1);
    let edad = hoy.getFullYear() - nac.getFullYear();
    const m = hoy.getMonth() - nac.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) {
        edad--;
    }

    const alertas_edad = [];
    let isKids = edad < 16;
    let consistenciaCorrecta = true;

    let fajaKey = cinturon_actual || 'Branca';
    if (typeof fajaKey === 'string') {
        fajaKey = fajaKey.trim();
        fajaKey = fajaKey.charAt(0).toUpperCase() + fajaKey.slice(1).toLowerCase();
    }
    if (fajaKey === 'Blanco') fajaKey = 'Branca';
    if (fajaKey === 'Morado') fajaKey = 'Roxa';
    if (fajaKey === 'Marron') fajaKey = 'Marrom';
    if (fajaKey === 'Negra') fajaKey = 'Preta';

    if (edad >= 16) {
        if (REGLAS_GRACIE_BARRA.KIDS.cinturones[fajaKey] && fajaKey !== 'Branca') {
            alertas_edad.push({
                tipo: 'MIGRACION',
                mensaje: `El alumno cumplió 16 años (Edad actual: ${edad} años) y tiene cinturón infantil (${cinturon_actual}). Se debe migrar manualmente al sistema de Adultos (Cinturón Blanco o Azul).`
            });
            isKids = false;
        }
    } else {
        const cinturonKids = REGLAS_GRACIE_BARRA.KIDS.cinturones[fajaKey];
        if (cinturonKids) {
            if (edad < cinturonKids.edadMin || edad > cinturonKids.edadMax) {
                consistenciaCorrecta = false;
                alertas_edad.push({
                    tipo: 'INCONSISTENCIA',
                    mensaje: `Inconsistencia de Edad: El alumno infantil tiene ${edad} años pero posee el cinturón '${cinturon_actual}' (${cinturonKids.grupo}), el cual está permitido únicamente de ${cinturonKids.edadMin} a ${cinturonKids.edadMax} años.`
                });
            }
        }
    }

    // 1. Calcular frecuencia semanal real basada en las asistencias de los últimos 30 días
    let frecuenciaSemanalReal = frecuencia_semanal || 2;
    if (asistencias && asistencias.length > 0) {
        const hoyMs = hoy.getTime();
        const hace30diasMs = hoyMs - (30 * 24 * 60 * 60 * 1000);
        const asistenciasUltimoMes = asistencias.filter(a => {
            const t = new Date(a).getTime();
            return t >= hace30diasMs && t <= hoyMs;
        });

        const fechasValidasMs = asistencias.map(a => new Date(a).getTime());
        const primeraAsistenciaMs = Math.min(...fechasValidasMs);
        const baseMs = fecha_ultimo_grado ? new Date(fecha_ultimo_grado).getTime() : primeraAsistenciaMs;

        const tiempoTranscurridoMs = hoyMs - Math.min(baseMs, primeraAsistenciaMs);
        const diasPosibles = Math.min(30, Math.max(7, Math.floor(tiempoTranscurridoMs / (1000 * 60 * 60 * 24))));
        const semanas = diasPosibles / 7;

        if (semanas > 0) {
            const calculada = asistenciasUltimoMes.length / semanas;
            frecuenciaSemanalReal = Math.max(frecuencia_semanal || 2.0, parseFloat(calculada.toFixed(2)));
        }
    }

    // 2. Determinar la fecha de inicio del tramo actual
    let startCompareDate = (grado_actual === 0) 
        ? (fecha_inicio_faja ? new Date(fecha_inicio_faja) : null)
        : (fecha_ultimo_grado ? new Date(fecha_ultimo_grado) : null);

    if (!startCompareDate || isNaN(startCompareDate.getTime())) {
        if (fecha_ultimo_grado && !isNaN(new Date(fecha_ultimo_grado).getTime())) startCompareDate = new Date(fecha_ultimo_grado);
        else if (fecha_inicio_faja && !isNaN(new Date(fecha_inicio_faja).getTime())) startCompareDate = new Date(fecha_inicio_faja);
        else startCompareDate = new Date(hoy.getFullYear() - 1, 0, 1);
    }

    const formatLocalDate = (dateVal) => {
        if (!dateVal) return "";
        const d = new Date(dateVal);
        if (isNaN(d.getTime())) return "";
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const r = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${r}`;
    };

    const strStartCompare = formatLocalDate(startCompareDate);

    // Filtrar asistencias del tramo actual
    const asistenciasTramo = (asistencias || [])
        .filter(a => formatLocalDate(a) >= strStartCompare)
        .sort((a, b) => new Date(a) - new Date(b));

    // Clases acumuladas
    const clases_acumuladas = (clases_tramo_manual !== undefined && clases_tramo_manual !== null && clases_tramo_manual !== "" && !isNaN(clases_tramo_manual))
        ? parseInt(clases_tramo_manual)
        : (permanencia_manual !== undefined && permanencia_manual !== null && permanencia_manual !== "" && !isNaN(permanencia_manual))
            ? parseInt(permanencia_manual)
            : asistenciasTramo.length;

    // 3. Requisitos del tramo
    const reqs = getRequisitosAcumulados(fajaKey, grado_actual);
    const reqClases = (clases_para_graduacion !== undefined && clases_para_graduacion !== null && clases_para_graduacion !== "" && !isNaN(clases_para_graduacion))
        ? parseInt(clases_para_graduacion)
        : reqs.clases;

    let reqMeses = reqs.meses || 1;
    let reqDias = reqs.dias;

    if (dias_para_graduacion !== undefined && dias_para_graduacion !== null && dias_para_graduacion !== "" && !isNaN(dias_para_graduacion)) {
        reqDias = parseInt(dias_para_graduacion);
        reqMeses = Math.round(reqDias / 30);
    }

    // Fecha en que se cumple la permanencia mínima (meses calendario exactos desde el inicio del tramo)
    let fechaMinPermanencia;
    if (reqMeses >= 1) {
        fechaMinPermanencia = addMonths(startCompareDate, reqMeses);
    } else {
        fechaMinPermanencia = new Date(startCompareDate.getTime() + reqDias * 24 * 60 * 60 * 1000);
    }

    const totalDiasTramo = Math.max(1, Math.round((fechaMinPermanencia.getTime() - startCompareDate.getTime()) / (1000 * 60 * 60 * 24)));

    // Días transcurridos y restantes
    const diffTime = Math.max(0, hoy.getTime() - startCompareDate.getTime());
    const dias_transcurridos = isNaN(diffTime) ? 0 : Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const dias_restantes = Math.max(0, Math.ceil((fechaMinPermanencia.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24)));

    const clases_restantes = Math.max(0, reqClases - clases_acumuladas);

    const tiempoCumplido = hoy >= fechaMinPermanencia || dias_transcurridos >= totalDiasTramo;
    const clasesCumplidas = clases_acumuladas >= reqClases;
    const elegible = tiempoCumplido && clasesCumplidas;

    let bloqueo_factor = "Ninguno";
    if (elegible) {
        bloqueo_factor = "Ninguno";
    } else if (!tiempoCumplido && clasesCumplidas) {
        bloqueo_factor = "Bloqueado por Tiempo";
    } else if (tiempoCumplido && !clasesCumplidas) {
        bloqueo_factor = "Bloqueado por Asistencias";
    } else {
        bloqueo_factor = "Bloqueado por Ambas";
    }

    const contadores_visuales = {
        grado: {
            acumuladas: clases_acumuladas,
            requeridas: reqClases,
            porcentaje: Math.min(100, Math.round((clases_acumuladas / reqClases) * 100))
        },
        permanencia: {
            acumuladas: Math.min(dias_transcurridos, totalDiasTramo),
            requeridas: totalDiasTramo,
            porcentaje: Math.min(100, Math.round((dias_transcurridos / totalDiasTramo) * 100))
        }
    };

    let fecha_estimada_promocion = null;
    if (elegible) {
        fecha_estimada_promocion = hoy.toISOString().split('T')[0];
    } else {
        // 1. Fecha por permanencia de meses reglamentaria
        const fechaPorPermanencia = new Date(fechaMinPermanencia);

        // 2. Fecha proyectada para completar las clases técnicas restantes a su ritmo real
        let fechaPorClases;
        if (clases_restantes === 0) {
            fechaPorClases = new Date(hoy);
        } else {
            const freq = (frecuenciaSemanalReal && !isNaN(frecuenciaSemanalReal) && frecuenciaSemanalReal > 0) ? frecuenciaSemanalReal : 2;
            const validClasesRest = !isNaN(clases_restantes) ? Math.max(0, clases_restantes) : 0;
            const diasParaClases = Math.ceil((validClasesRest / freq) * 7);
            fechaPorClases = new Date(hoy.getTime() + (diasParaClases * 24 * 60 * 60 * 1000));
        }

        // Se requiere cumplir AMBAS condiciones: la fecha estimada es la mayor entre la de permanencia y la de clases.
        // Si no cumple las clases a tiempo, se proyecta más adelante cuando termine de asistir.
        const fechaProyectada = new Date(Math.max(fechaPorPermanencia.getTime(), fechaPorClases.getTime()));
        fecha_estimada_promocion = !isNaN(fechaProyectada.getTime()) 
            ? fechaProyectada.toISOString().split('T')[0] 
            : hoy.toISOString().split('T')[0];
    }

    return {
        elegible,
        estado_secuencial: 3,
        tieneDeuda: false,
        deudaClases: 0,
        msgDeuda: "",
        dias_transcurridos,
        dias_requeridos: totalDiasTramo,
        dias_restantes,
        clases_acumuladas,
        clases_requeridas: reqClases,
        clases_restantes,
        bloqueo_factor,
        fecha_estimada_promocion,
        alertas_edad,
        consistenciaCorrecta,
        edad,
        frecuencia_semanal_real: frecuenciaSemanalReal,
        contadores_visuales,
        asistenciasTotalesFaja: (asistencias || []).length,
        msgAlertaDeuda: ""
    };
};

export const addMonths = (dateVal, months) => {
    const d = new Date(dateVal);
    if (isNaN(d.getTime())) return new Date();
    const day = d.getDate();
    d.setMonth(d.getMonth() + months);
    if (d.getDate() !== day) {
        d.setDate(0);
    }
    return d;
};

export const getRequisitosAcumulados = (faja, grado) => {
    let key = faja || 'Branca';
    if (typeof key === 'string') {
        key = key.trim();
        key = key.charAt(0).toUpperCase() + key.slice(1).toLowerCase();
    }
    if (key === 'Blanco') key = 'Branca';
    if (key === 'Morado') key = 'Roxa';
    if (key === 'Marron') key = 'Marrom';
    if (key === 'Negra') key = 'Preta';

    let isKids = !!REGLAS_GRACIE_BARRA.KIDS.cinturones[key];
    const gNum = Number(grado) || 0;
    
    let clases = 32;
    let dias = 122;
    let meses = 4;

    if (isKids) {
        clases = 32;
        dias = 122;
        meses = 4;
    } else {
        const reglasAdulto = REGLAS_GRACIE_BARRA.ADULTOS[key] || REGLAS_GRACIE_BARRA.ADULTOS['Branca'];
        if (reglasAdulto.tramos && reglasAdulto.tramos[gNum] !== undefined) {
            const tr = reglasAdulto.tramos[gNum];
            clases = tr.clases;
            dias = tr.dias;
            meses = tr.meses !== undefined ? tr.meses : Math.round(tr.dias / 30);
        } else if (reglasAdulto.defaultTramo) {
            clases = reglasAdulto.defaultTramo.clases;
            dias = reglasAdulto.defaultTramo.dias;
            meses = reglasAdulto.defaultTramo.meses !== undefined ? reglasAdulto.defaultTramo.meses : Math.round(reglasAdulto.defaultTramo.dias / 30);
        }
    }

    return { clases, dias, meses };
};
