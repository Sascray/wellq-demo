/* WellQ · datos compartidos de la demo */
(function () {
  'use strict';

  const STATUS = {
    stable: { label: 'Estable', className: 'stable', color: '#059669' },
    attention: { label: 'Atención', className: 'attention', color: '#d97706' },
    alert: { label: 'Alerta', className: 'alert', color: '#dc2626' }
  };

  const patients = [
    {
      id: 'P-001', name: 'Ana González', age: 54, sex: 'F',
      device: 'Apple Watch Series 9', diagnosis: 'Hipertensión arterial', status: 'stable',
      pulse: 72, spo2: 98, temp: 36.6, steps: 8432, sys: 128, dia: 82, glucose: 95,
      sleep: 450, active: 180, distance: 6.4, battery: 94, lastSync: 2,
      phone: '+34 612 345 678', email: 'ana.gonzalez@wellq.demo',
      notes: 'Buen control tensional durante la última semana. Mantener el tratamiento actual y revisión en 30 días.'
    },
    {
      id: 'P-002', name: 'Roberto Méndez', age: 67, sex: 'M',
      device: 'Samsung Galaxy Watch 6', diagnosis: 'Diabetes tipo 2', status: 'attention',
      pulse: 88, spo2: 95, temp: 37.1, steps: 5210, sys: 145, dia: 90, glucose: 140,
      sleep: 380, active: 95, distance: 4.0, battery: 71, lastSync: 8,
      phone: '+34 623 456 789', email: 'roberto.mendez@wellq.demo',
      alertReason: 'Glucosa 140 mg/dL · por encima del objetivo',
      notes: 'Glucosa en ayunas elevada en las últimas tres lecturas. Revisar adherencia a la dieta y ajustar tratamiento.'
    },
    {
      id: 'P-003', name: 'Lucía Fernández', age: 41, sex: 'F',
      device: 'Fitbit Sense 2', diagnosis: 'Asma leve', status: 'stable',
      pulse: 64, spo2: 99, temp: 36.4, steps: 11200, sys: 118, dia: 75, glucose: 88,
      sleep: 520, active: 210, distance: 8.6, battery: 88, lastSync: 1,
      phone: '+34 634 567 890', email: 'lucia.fernandez@wellq.demo',
      notes: 'Excelente capacidad pulmonar y adherencia al tratamiento. Sin episodios de disnea registrados.'
    },
    {
      id: 'P-004', name: 'Diego Torres', age: 72, sex: 'M',
      device: 'Garmin Venu 3', diagnosis: 'EPOC', status: 'alert',
      pulse: 94, spo2: 92, temp: 37.8, steps: 3400, sys: 160, dia: 95, glucose: 165,
      sleep: 410, active: 60, distance: 2.6, battery: 42, lastSync: 4,
      phone: '+34 645 678 901', email: 'diego.torres@wellq.demo',
      alertReason: 'SpO₂ 92% y temperatura 37.8 °C',
      notes: 'Desaturación persistente y fiebre leve. Se recomienda contacto prioritario y valorar ingreso.'
    },
    {
      id: 'P-005', name: 'Elena Ruiz', age: 38, sex: 'F',
      device: 'Google Pixel Watch', diagnosis: 'Hipotiroidismo', status: 'stable',
      pulse: 76, spo2: 97, temp: 36.5, steps: 9600, sys: 122, dia: 78, glucose: 90,
      sleep: 480, active: 150, distance: 7.4, battery: 63, lastSync: 3,
      phone: '+34 656 789 012', email: 'elena.ruiz@wellq.demo',
      notes: 'Valores dentro del rango esperado. Próxima analítica de control en dos semanas.'
    },
    {
      id: 'P-006', name: 'Carlos Silva', age: 59, sex: 'M',
      device: 'Huawei Watch GT 4', diagnosis: 'Insuficiencia cardíaca', status: 'alert',
      pulse: 102, spo2: 93, temp: 37.3, steps: 4100, sys: 152, dia: 94, glucose: 110,
      sleep: 340, active: 70, distance: 3.2, battery: 56, lastSync: 6,
      phone: '+34 667 890 123', email: 'carlos.silva@wellq.demo',
      alertReason: 'FC 102 bpm · taquicardia sostenida',
      notes: 'Taquicardia mantenida en las últimas 6 horas. Revisar diuréticos y programar ecocardiograma.'
    },
    {
      id: 'P-007', name: 'Marta Navarro', age: 45, sex: 'F',
      device: 'Apple Watch SE', diagnosis: 'Migraña crónica', status: 'stable',
      pulse: 70, spo2: 98, temp: 36.5, steps: 7800, sys: 119, dia: 76, glucose: 92,
      sleep: 460, active: 160, distance: 5.8, battery: 82, lastSync: 2,
      phone: '+34 678 901 234', email: 'marta.navarro@wellq.demo',
      notes: 'Patrón de sueño estable. Sin crisis de migraña en los últimos 14 días.'
    },
    {
      id: 'P-008', name: 'Javier Romero', age: 63, sex: 'M',
      device: 'Withings ScanWatch 2', diagnosis: 'Arritmia auricular', status: 'alert',
      pulse: 86, spo2: 96, temp: 36.8, steps: 6100, sys: 138, dia: 86, glucose: 105,
      sleep: 360, active: 110, distance: 4.4, battery: 49, lastSync: 5,
      phone: '+34 689 012 345', email: 'javier.romero@wellq.demo',
      alertReason: 'Ritmo irregular detectado por el ECG',
      notes: 'El ECG del wearable detectó un episodio de ritmo irregular a las 04:12. Confirmar con ECG de 12 derivaciones.'
    }
  ];

  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    watch: '<rect x="5" y="5" width="14" height="14" rx="5"/><path d="M9 2h6"/><path d="M9 22h6"/><path d="M12 9v3l2 1.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    droplet: '<path d="M12 2.7s6 6.1 6 11.3a6 6 0 0 1-12 0C6 8.8 12 2.7 12 2.7Z"/>',
    thermometer: '<path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 1 1 4 0Z"/><path d="M12 9v6"/>',
    footprints: '<path d="M4 16v-2.4C4 11.5 3 10.5 3 8c0-2.7 1.5-6 4.5-6C9.4 2 10 3.8 10 5.5c0 3.1-2 5.7-2 8.7V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.4c0-2.1 1-2.5 1-5.5 0-2.7-1.5-6-4.5-6C14.6 6 14 7.8 14 9.5c0 3.1 2 5.7 2 8.7V20a2 2 0 1 0 4 0Z"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 10h7v4H6z"/>',
    wifi: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 19.5h.01"/>',
    'arrow-left': '<path d="m15 18-6-6 6-6"/><path d="M9 12h12"/>',
    'arrow-right': '<path d="m9 18 6-6-6-6"/><path d="M3 12h12"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    check: '<path d="m20 6-11 11-5-5"/>',
    alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.6V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    play: '<path d="m6 3 14 9-14 9V3Z"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    filter: '<path d="M4 5h16"/><path d="M7 12h10"/><path d="M10 19h4"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M6 8h3l2 4 2-6 2 2h3"/>',
    sparkles: '<path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z"/><path d="M5 17v3"/><path d="M3.5 18.5h3"/><path d="M19 14v3"/><path d="M17.5 15.5h3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>'
  };

  function icon(name, size, className) {
    const body = ICONS[name] || ICONS.activity;
    const s = size || 20;
    return '<svg class="icon ' + (className || '') + '" width="' + s + '" height="' + s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function initials(name) {
    return name.split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }

  function seededRandom(seed) {
    let a = seed >>> 0;
    return function () {
      a += 0x6D2B79F5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getStatus(patient) {
    return STATUS[patient.status] || STATUS.stable;
  }

  function statusForReading(reading) {
    if (reading.spo2 < 94 || reading.pulse > 100 || reading.temp >= 37.5 || reading.sys >= 150) return 'alert';
    if (reading.spo2 < 97 || reading.pulse > 90 || reading.temp >= 37.2 || reading.sys >= 140 || reading.glucose >= 140) return 'attention';
    return 'stable';
  }

  const HISTORY_VARIATION = [
    { pulse: 0, spo2: 0, temp: 0, sys: 0, dia: 0, glucose: 0, factor: 1, label: 'Ahora' },
    { pulse: -4, spo2: 1, temp: -0.2, sys: -5, dia: -3, glucose: -3, factor: 0.86, label: 'Hace 1 hora' },
    { pulse: 6, spo2: -1, temp: 0.2, sys: 6, dia: 4, glucose: 5, factor: 0.62, label: 'Hace 3 horas' },
    { pulse: -2, spo2: 1, temp: -0.1, sys: -2, dia: -1, glucose: -2, factor: 0.38, label: 'Hace 6 horas' },
    { pulse: 12, spo2: -2, temp: 0.4, sys: 8, dia: 6, glucose: 8, factor: 0.2, label: 'Hace 12 horas' }
  ];

  function getHistory(patient) {
    return HISTORY_VARIATION.map(function (v) {
      const reading = {
        label: v.label,
        pulse: Math.max(45, patient.pulse + v.pulse),
        spo2: Math.min(100, Math.max(85, patient.spo2 + v.spo2)),
        temp: +(patient.temp + v.temp).toFixed(1),
        steps: Math.round(patient.steps * v.factor),
        sys: patient.sys + v.sys,
        dia: patient.dia + v.dia,
        glucose: Math.max(60, patient.glucose + v.glucose)
      };
      reading.status = statusForReading(reading);
      return reading;
    });
  }

  function getHeartSeries(patient) {
    const random = seededRandom(hashString(patient.id));
    const now = Date.now();
    const series = [];
    for (let i = 0; i < 24; i++) {
      const at = new Date(now - (23 - i) * 60 * 60 * 1000);
      const circadian = Math.sin(((i - 7) / 24) * Math.PI * 2) * 5.5;
      let value = patient.pulse + circadian + (random() - 0.5) * 9;
      if (patient.status === 'alert' && i >= 18) value += 6 + (i - 18) * 1.1;
      series.push({ at: at, value: Math.round(Math.max(48, Math.min(145, value))) });
    }
    return series;
  }

  function getWeekActivity(patient) {
    const random = seededRandom(hashString(patient.id + '-week'));
    const days = [];
    const base = patient.steps || 7000;
    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(day.getDate() - i);
      days.push({
        date: day,
        label: day.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', ''),
        value: Math.round(base * (0.72 + random() * 0.55))
      });
    }
    return days;
  }

  function getNetworkWeek() {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const day = new Date(now);
      day.setDate(now.getDate() - i);
      const base = 42500 + (i % 3) * 2400;
      days.push({
        date: day,
        label: day.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', ''),
        value: base + Math.round(Math.sin(i * 1.3) * 3800) + i * 620
      });
    }
    return days;
  }

  function getAlerts() {
    const order = { alert: 0, attention: 1 };
    return patients.filter(function (p) { return p.status !== 'stable'; })
      .sort(function (a, b) { return order[a.status] - order[b.status]; })
      .map(function (p) {
        return {
          patient: p,
          status: p.status,
          title: p.name,
          reason: p.alertReason || 'Revisar lecturas recientes',
          time: p.lastSync
        };
      });
  }

  function getPatient(id) {
    return patients.find(function (p) { return p.id === id; }) || patients[0];
  }

  function formatNumber(value) {
    return new Intl.NumberFormat('es-ES').format(value);
  }

  function timeAgo(minutes) {
    if (minutes < 1) return 'Ahora mismo';
    if (minutes < 60) return 'Hace ' + Math.round(minutes) + ' min';
    const hours = Math.round(minutes / 60);
    return 'Hace ' + hours + (hours === 1 ? ' hora' : ' horas');
  }

  window.WellQ = {
    STATUS: STATUS,
    patients: patients,
    icon: icon,
    initials: initials,
    getStatus: getStatus,
    getHistory: getHistory,
    getHeartSeries: getHeartSeries,
    getWeekActivity: getWeekActivity,
    getNetworkWeek: getNetworkWeek,
    getAlerts: getAlerts,
    getPatient: getPatient,
    formatNumber: formatNumber,
    timeAgo: timeAgo,
    statusForReading: statusForReading
  };
}());
