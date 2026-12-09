/* =========================================================
   LARA · INFORME SEMANAL FAMILIAR (6.º PRIMARIA, ARAGÓN)
   - Dominio curricular agrupado por bloques oficiales (Orden ECD/1112/2022)
   - Submisiones / pruebas completadas (X/4 por misión + totales)
   - Rendimiento en juegos (Calcula, Ortografía, Vocabulario, Soluciones, Memoria, Explora)
   - Plan de repaso accionable ("Practicar juntos") + Exportación WhatsApp / PNG / PDF
   ========================================================= */
(function () {
'use strict';
const A = window.Adv = window.Adv || {};
const REPORTS = {};

const MONTHS_ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
}

function clamp(min, max, val) {
  return Math.max(min, Math.min(max, val));
}

function toDayKey(date) {
  const d = new Date(date.getTime());
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function isoWeekKey(dateInput) {
  const d = dateInput ? new Date(dateInput) : new Date();
  const utc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((utc - yearStart) / 86400000) + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function last7DaysInfo(nowInput) {
  const now = nowInput ? new Date(nowInput) : new Date();
  const keys = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    keys.push(toDayKey(d));
  }
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const rangeLabel = start.getMonth() === end.getMonth()
    ? `${start.getDate()}–${end.getDate()} ${MONTHS_ES[end.getMonth()]}`
    : `${start.getDate()} ${MONTHS_ES[start.getMonth()]}–${end.getDate()} ${MONTHS_ES[end.getMonth()]}`;
  return { keys, keySet: new Set(keys), rangeLabel, now };
}

function fmtDur(totalSeconds) {
  const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
  if (sec < 60) return `${sec} s`;
  if (sec < 3600) return `${Math.round(sec / 60)} min`;
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  if (m === 60) return `${h + 1} h`;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

function statusInfo(pct) {
  if (pct >= 75) return { key: 'mastered', label: 'Dominado', color: '#10b981' };
  if (pct >= 35) return { key: 'progress', label: 'En progreso', color: '#f59e0b' };
  if (pct > 0) return { key: 'starting', label: 'Empezando', color: '#ef4444' };
  return { key: 'unstarted', label: 'Sin empezar', color: '#94a3b8' };
}

function gameBadge(pct) {
  if (pct >= 80) return { label: 'Muy bien', color: '#10b981' };
  if (pct >= 60) return { label: 'En progreso', color: '#f59e0b' };
  return { label: 'A reforzar', color: '#ef4444' };
}

function computeMissionStats(m, pAdv, exams, inbox) {
  const pm = pAdv && pAdv[m.id];
  const s = (pm && Array.isArray(pm.s)) ? pm.s : [0, 0, 0];
  const b = (pm && pm.b) ? 1 : 0;
  const nodeFlags = [s[0] ? 1 : 0, s[1] ? 1 : 0, s[2] ? 1 : 0, b ? 1 : 0];
  const doneNodes = nodeFlags[0] + nodeFlags[1] + nodeFlags[2] + nodeFlags[3];
  const stArr = (pm && Array.isArray(pm.stars)) ? pm.stars : [0, 0, 0, 0];
  const stars = (Number(stArr[0]) || 0) + (Number(stArr[1]) || 0) + (Number(stArr[2]) || 0) + (Number(stArr[3]) || 0);
  const starsPct = (stars / 12) * 100;

  const mExams = exams.filter(ex => ex && (Number(ex.missionId) === m.id || ex.title === 'Examen: ' + m.title));
  const examAvg = mExams.length
    ? Math.round((mExams.reduce((acc, ex) => acc + (Number(ex.nota) || 0), 0) / mExams.length) * 10) / 10
    : null;
  const examPct = examAvg !== null ? clamp(0, 100, examAvg * 10) : null;

  const pendingFails = inbox.filter(it => it && Number(it.missionId) === m.id).length;
  const failPenalty = Math.min(20, pendingFails * 4);

  let masteryPct = 0;
  if (doneNodes > 0 || stars > 0 || examPct !== null) {
    const base = examPct !== null ? (0.60 * starsPct + 0.40 * examPct) : starsPct;
    masteryPct = clamp(0, 100, Math.round(base - failPenalty));
  }

  return {
    id: m.id,
    subject: m.subject,
    mission: m.mission,
    title: m.title,
    block: m.block || 'General',
    nodeFlags,
    doneNodes,
    stars: clamp(0, 12, stars),
    examAvg,
    examCount: mExams.length,
    pendingFails,
    masteryPct,
    status: statusInfo(masteryPct)
  };
}

function estimateGameDurationSec(h) {
  if (!h || !h.type) return 0;
  if (typeof h.time === 'number' && h.time > 0) return h.time;
  if (h.type === 'calcula') {
    const avgT = Number(h.avgTime) || 0;
    const tot = Number(h.total) || 0;
    if (avgT > 0 && tot > 0) return Math.round(avgT * tot);
    return 60;
  }
  if (h.type === 'soluciones' || h.type === 'problemas') return Math.max(45, (Number(h.score) || 1) * 30);
  return 60;
}

function summarizeGames(hist, mastery, keySet) {
  const typed = hist.filter(h => h && h.type && h.type !== 'cloud_activity');
  const inWeek = h => h && h.d && keySet.has(String(h.d).slice(0, 10));
  const out = [];

  // 1. Calcula
  const calcSessions = typed.filter(h => h.type === 'calcula');
  const calcMastery = (mastery && mastery.calcula && typeof mastery.calcula === 'object') ? mastery.calcula : { '+': 1, '-': 1, '*': 1, '/': 1 };
  const hasCalcLevels = ['+', '-', '*', '/'].some(op => Number(calcMastery[op]) > 1);
  if (calcSessions.length > 0 || hasCalcLevels) {
    const weekCalc = calcSessions.filter(inWeek);
    const src = weekCalc.length ? weekCalc : calcSessions;
    let corr = 0, tot = 0, weightedTime = 0, timeWeight = 0;
    src.forEach(h => {
      const s = Number(h.score) || 0;
      const t = Number(h.total) || s;
      corr += s;
      tot += t;
      if (Number(h.avgTime) > 0 && s > 0) { weightedTime += Number(h.avgTime) * s; timeWeight += s; }
    });
    const acc = tot > 0 ? Math.round((corr / tot) * 100) : null;
    const avgSec = timeWeight > 0 ? (Math.round((weightedTime / timeWeight) * 10) / 10) : null;
    const levelsStr = `+ N${calcMastery['+'] || 1} · − N${calcMastery['-'] || 1} · × N${calcMastery['*'] || 1} · ÷ N${calcMastery['/'] || 1}`;
    const stat = src.length
      ? `${src.length} ${src.length === 1 ? 'partida' : 'partidas'}${acc !== null ? ` · ${acc} % acierto` : ''}${avgSec !== null ? ` · ${String(avgSec).replace('.', ',')} s/op` : ''}`
      : 'Práctica por operaciones';
    out.push({
      id: 'calcula',
      icon: '⚡',
      name: 'Calcula',
      inLastWeek: weekCalc.length > 0,
      stat,
      sub: `Niveles actuales: ${levelsStr}`,
      badge: acc !== null ? gameBadge(acc) : { label: 'Activo', color: '#8b5cf6' },
      scorePct: acc !== null ? acc : 70
    });
  }

  // 2. Ortografía y 3. Vocabulario
  [['ortografia', '✍️', 'Ortografía'], ['vocabulario', '🗣️', 'Vocabulario']].forEach(([key, icon, name]) => {
    const list = typed.filter(h => h.type === key);
    if (!list.length) return;
    const wk = list.filter(inWeek);
    const src = wk.length ? wk : list;
    let corr = 0, tot = 0;
    src.forEach(h => { corr += Number(h.score) || 0; tot += Number(h.total) || 0; });
    const acc = tot > 0 ? Math.round((corr / tot) * 100) : Math.round(src.reduce((a, h) => a + (Number(h.accuracy) || 0), 0) / src.length);
    out.push({
      id: key,
      icon,
      name,
      inLastWeek: wk.length > 0,
      stat: `${src.length} ${src.length === 1 ? 'partida' : 'partidas'} · ${acc} % precisión`,
      sub: tot > 0 ? `${corr} de ${tot} aciertos${wk.length ? ' esta semana' : ' (últimas partidas)'}` : 'Precisión media registrada',
      badge: gameBadge(acc),
      scorePct: acc
    });
  });

  // 4. Soluciones (Problemas)
  const solList = typed.filter(h => h.type === 'soluciones' || h.type === 'problemas');
  if (solList.length > 0) {
    const wk = solList.filter(inWeek);
    const src = wk.length ? wk : solList;
    const solved = src.reduce((a, h) => a + (Number(h.score) || 0), 0);
    const lvl = (mastery && Number(mastery.problemasLevel)) || 1;
    out.push({
      id: 'soluciones',
      icon: '🧩',
      name: 'Soluciones (Problemas)',
      inLastWeek: wk.length > 0,
      stat: `${src.length} ${src.length === 1 ? 'partida' : 'partidas'} · ${solved} ${solved === 1 ? 'problema resuelto' : 'problemas resueltos'}`,
      sub: `Nivel actual de problemas: ${lvl} de 5`,
      badge: { label: solved >= 4 ? 'Muy bien' : 'En progreso', color: solved >= 4 ? '#10b981' : '#f59e0b' },
      scorePct: solved >= 4 ? 85 : 65
    });
  }

  // 5. Memoria
  const memList = typed.filter(h => h.type === 'memoria');
  if (memList.length > 0) {
    const wk = memList.filter(inWeek);
    const src = wk.length ? wk : memList;
    const avgAtt = Math.round((src.reduce((a, h) => a + (Number(h.attempts) || 0), 0) / src.length) * 10) / 10;
    const avgPairs = Math.round((src.reduce((a, h) => a + (Number(h.pairs) || 6), 0) / src.length) * 10) / 10;
    const avgTime = Math.round(src.reduce((a, h) => a + (Number(h.time) || 0), 0) / src.length);
    const eff = avgAtt > 0 ? clamp(0, 100, Math.round((avgPairs / avgAtt) * 100)) : 75;
    out.push({
      id: 'memoria',
      icon: '🧠',
      name: 'Memoria',
      inLastWeek: wk.length > 0,
      stat: `${src.length} ${src.length === 1 ? 'partida' : 'partidas'} · ${String(avgAtt).replace('.', ',')} intentos (${avgPairs} parejas)`,
      sub: avgTime > 0 ? `Tiempo medio: ${avgTime} s` : 'Gimnasia visual y cálculo rápido',
      badge: gameBadge(eff),
      scorePct: eff
    });
  }

  // 6. Explora
  const expList = typed.filter(h => h.type === 'explora');
  if (expList.length > 0) {
    const wk = expList.filter(inWeek);
    const src = wk.length ? wk : expList;
    const ppms = src.map(h => Number(h.ppm) || 0).filter(v => v > 0);
    const avgPpm = ppms.length ? Math.round(ppms.reduce((a, b) => a + b, 0) / ppms.length) : null;
    const speedTag = avgPpm === null ? { label: 'Completada', color: '#06b6d4' }
      : avgPpm >= 180 ? { label: 'Lectora veloz', color: '#10b981' }
      : avgPpm >= 120 ? { label: 'Fluida', color: '#06b6d4' }
      : { label: 'Buen ritmo', color: '#f59e0b' };
    out.push({
      id: 'explora',
      icon: '📖',
      name: 'Explora (Lectura)',
      inLastWeek: wk.length > 0,
      stat: `${src.length} ${src.length === 1 ? 'lectura' : 'lecturas'}${avgPpm ? ` · ${avgPpm} ppm` : ''}`,
      sub: 'Comprensión lectora superada al 100 %',
      badge: speedTag,
      scorePct: 90
    });
  }

  return out;
}

A.recordWeeklySnapshot = function (advMetaObj, advObj, nowInput) {
  if (!advMetaObj || typeof advMetaObj !== 'object') return null;
  if (!Array.isArray(advMetaObj.weeklySnapshots)) advMetaObj.weeklySnapshots = [];
  const metaList = Array.isArray(A.meta) ? A.meta : [];
  if (!metaList.length) return null;
  const inbox = Array.isArray(advMetaObj.inbox) ? advMetaObj.inbox : [];
  const exams = Array.isArray(advMetaObj.exams) ? advMetaObj.exams : [];
  let sumPct = 0;
  let totalDoneNodes = 0;
  metaList.forEach(m => {
    const ms = computeMissionStats(m, advObj || {}, exams, inbox);
    sumPct += ms.masteryPct;
    totalDoneNodes += ms.doneNodes;
  });
  const pct = Math.round(sumPct / metaList.length);
  const wk = isoWeekKey(nowInput);
  const nowTs = nowInput ? new Date(nowInput).getTime() : Date.now();
  const idx = advMetaObj.weeklySnapshots.findIndex(s => s && s.weekKey === wk);
  const snap = { weekKey: wk, pct, doneNodes: totalDoneNodes, ts: nowTs };
  if (idx >= 0) advMetaObj.weeklySnapshots[idx] = snap;
  else advMetaObj.weeklySnapshots.push(snap);
  advMetaObj.weeklySnapshots = advMetaObj.weeklySnapshots
    .filter(s => s && s.weekKey)
    .sort((a, b) => String(a.weekKey).localeCompare(String(b.weekKey)))
    .slice(-12);
  return snap;
};

A.computeWeeklyReport = function (ctx) {
  const c = ctx || {};
  const metaList = Array.isArray(A.meta) ? A.meta : [];
  const subjectsDef = Array.isArray(A.SUBJECTS) ? A.SUBJECTS : [];
  const { keys: last7Keys, keySet, rangeLabel, now } = last7DaysInfo(c.now);

  const progress = c.progress || {};
  const pAdv = (progress.adv && typeof progress.adv === 'object') ? progress.adv : {};
  const advMeta = (progress.advMeta && typeof progress.advMeta === 'object') ? progress.advMeta : {};
  const inbox = Array.isArray(advMeta.inbox) ? advMeta.inbox : [];
  const exams = Array.isArray(advMeta.exams) ? advMeta.exams : [];
  const metrics = (c.metrics && typeof c.metrics === 'object') ? c.metrics : {};
  const mtDaily = (metrics.daily && typeof metrics.daily === 'object') ? metrics.daily : {};

  const hist = (Array.isArray(c.history) && c.history.length)
    ? c.history
    : (Array.isArray(advMeta.history) && advMeta.history.length
      ? advMeta.history
      : (Array.isArray(progress.history) ? progress.history : []));
  const mastery = (c.mastery && Object.keys(c.mastery).length)
    ? c.mastery
    : ((advMeta.mastery && typeof advMeta.mastery === 'object') ? advMeta.mastery : {});

  // 1. Misiones, submisiones y asignaturas
  const allMissions = metaList.map(m => computeMissionStats(m, pAdv, exams, inbox));
  const subjects = subjectsDef.map(subDef => {
    const ms = allMissions.filter(m => m.subject === subDef.key);
    const totalMissions = ms.length;
    const pct = totalMissions ? Math.round(ms.reduce((a, m) => a + m.masteryPct, 0) / totalMissions) : 0;
    const masteredCount = ms.filter(m => m.status.key === 'mastered').length;
    const doneNodes = ms.reduce((a, m) => a + m.doneNodes, 0);
    const totalNodes = totalMissions * 4;

    const blockOrder = [];
    const blockMap = {};
    ms.forEach(m => {
      if (!blockMap[m.block]) {
        blockMap[m.block] = [];
        blockOrder.push(m.block);
      }
      blockMap[m.block].push(m);
    });
    const blocks = blockOrder.map(bName => {
      const bms = blockMap[bName];
      const bPct = Math.round(bms.reduce((a, m) => a + m.masteryPct, 0) / bms.length);
      return {
        name: bName,
        pct: bPct,
        status: statusInfo(bPct),
        doneNodes: bms.reduce((a, m) => a + m.doneNodes, 0),
        totalNodes: bms.length * 4,
        missionCount: bms.length
      };
    });

    return {
      key: subDef.key,
      short: subDef.short,
      icon: subDef.icon,
      color: subDef.color,
      pct,
      status: statusInfo(pct),
      masteredCount,
      totalMissions,
      doneNodes,
      totalNodes,
      blocks,
      missions: ms
    };
  });

  const totalMissions = allMissions.length;
  const overallPct = totalMissions ? Math.round(allMissions.reduce((a, m) => a + m.masteryPct, 0) / totalMissions) : 0;
  const totalDoneNodes = allMissions.reduce((a, m) => a + m.doneNodes, 0);
  const totalNodes = totalMissions * 4;
  const totalMasteredMissions = allMissions.filter(m => m.status.key === 'mastered').length;

  // Delta semanal real desde weeklySnapshots
  const currentWk = isoWeekKey(now);
  const snapshots = Array.isArray(advMeta.weeklySnapshots) ? advMeta.weeklySnapshots : [];
  const prevSnapshots = snapshots
    .filter(s => s && s.weekKey && s.weekKey !== currentWk)
    .sort((a, b) => String(a.weekKey).localeCompare(String(b.weekKey)));
  const prevSnap = prevSnapshots.length ? prevSnapshots[prevSnapshots.length - 1] : null;
  const delta = prevSnap ? (overallPct - (Number(prevSnap.pct) || 0)) : null;

  // 2. Actividad en los últimos 7 días
  const activeDaySet = new Set();
  last7Keys.forEach(dk => {
    if ((Number(mtDaily[dk]) || 0) > 0) activeDaySet.add(dk);
  });
  hist.forEach(h => {
    if (h && h.d) {
      const dk = String(h.d).slice(0, 10);
      if (keySet.has(dk)) activeDaySet.add(dk);
    }
  });
  exams.forEach(ex => {
    if (ex && ex.d) {
      const dk = String(ex.d).slice(0, 10);
      if (keySet.has(dk)) activeDaySet.add(dk);
    }
  });
  const activeDays = activeDaySet.size;

  const usageSec = (c.usage && Number(c.usage.last_7d_seconds) > 0) ? Number(c.usage.last_7d_seconds) : 0;
  let metricsWeekSec = 0;
  last7Keys.forEach(dk => { metricsWeekSec += Number(mtDaily[dk]) || 0; });
  let gamesWeekSec = 0;
  hist.forEach(h => {
    if (h && h.d && keySet.has(String(h.d).slice(0, 10)) && h.type) {
      gamesWeekSec += estimateGameDurationSec(h);
    }
  });
  const weekSeconds = usageSec > 0 ? usageSec : (metricsWeekSec + gamesWeekSec);

  let weekCorr = 0, weekTot = 0;
  hist.forEach(h => {
    if (!h || !h.d || !keySet.has(String(h.d).slice(0, 10))) return;
    if (h.type === 'calcula' || h.type === 'ortografia' || h.type === 'vocabulario') {
      weekCorr += Number(h.score) || 0;
      weekTot += Number(h.total) || 0;
    }
  });
  exams.forEach(ex => {
    if (!ex || !ex.d || !keySet.has(String(ex.d).slice(0, 10))) return;
    weekCorr += Number(ex.ft) || 0;
    weekTot += Number(ex.total) || 0;
  });
  const weekAccuracyPct = weekTot > 0 ? Math.round((weekCorr / weekTot) * 100) : null;
  const isLowActivity = activeDays <= 1 || weekSeconds < 600;

  // 3. Juegos (Aprendo Jugando)
  const games = summarizeGames(hist, mastery, keySet);

  // 4. Para repasar este fin de semana (máx. 3)
  const subByKey = {};
  subjects.forEach(s => { subByKey[s.key] = s; });

  const candidates = allMissions
    .filter(m => m.pendingFails > 0 || (m.examAvg !== null && m.examAvg < 6) || (m.doneNodes > 0 && m.masteryPct < 60))
    .map(m => {
      let priority = 0;
      let reason = '';
      let severity = 'medium';
      if (m.pendingFails > 0) {
        priority = 300 + m.pendingFails * 10;
        severity = m.pendingFails >= 3 ? 'high' : 'medium';
        reason = `${m.doneNodes}/4 pruebas · ${m.pendingFails} ${m.pendingFails === 1 ? 'fallo pendiente' : 'fallos pendientes'} por repasar`;
      } else if (m.examAvg !== null && m.examAvg < 6) {
        priority = 200 + Math.round((10 - m.examAvg) * 10);
        severity = m.examAvg < 5 ? 'high' : 'medium';
        reason = `${m.doneNodes}/4 pruebas · media de ${String(m.examAvg).replace('.', ',')} / 10 en simulacro`;
      } else {
        priority = 100 + (60 - m.masteryPct);
        reason = `${m.doneNodes}/4 pruebas · ${m.stars}/12 ⭐ (conviene consolidar)`;
      }
      return {
        missionId: m.id,
        subjectKey: m.subject,
        subjectShort: subByKey[m.subject] ? subByKey[m.subject].short : m.subject,
        title: m.title,
        doneNodes: m.doneNodes,
        reason,
        severity,
        priority
      };
    })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3);

  let reviewPlan = candidates;
  if (!reviewPlan.length) {
    const nextPending = allMissions.find(m => m.doneNodes < 4) || allMissions[0];
    if (nextPending) {
      reviewPlan = [{
        missionId: nextPending.id,
        subjectKey: nextPending.subject,
        subjectShort: subByKey[nextPending.subject] ? subByKey[nextPending.subject].short : nextPending.subject,
        title: isLowActivity ? 'Una sesión corta de 10 minutos' : nextPending.title,
        doneNodes: nextPending.doneNodes,
        reason: isLowActivity
          ? `Poca actividad esta semana. Empezar por «${nextPending.title}» (${subByKey[nextPending.subject].short}) es ideal para coger ritmo.`
          : `¡Sin fallos pendientes! Buen momento para avanzar con «${nextPending.title}» (${subByKey[nextPending.subject].short}).`,
        severity: 'medium',
        isHabitSuggestion: true
      }];
    }
  }

  // 5. Lo mejor de la semana
  const highlights = [];
  const topMastered = allMissions
    .filter(m => m.status.key === 'mastered')
    .sort((a, b) => (b.stars - a.stars) || (b.masteryPct - a.masteryPct))[0];
  if (topMastered) {
    highlights.push(`<b>${esc(topMastered.title)}</b> dominada (${topMastered.doneNodes}/4 pruebas, ⭐ ${topMastered.stars}/12)`);
  }
  const bestExam = exams.slice().sort((a, b) => (Number(b.nota) || 0) - (Number(a.nota) || 0))[0];
  if (bestExam && Number(bestExam.nota) >= 7) {
    highlights.push(`<b>${String(bestExam.nota).replace('.', ',')} / 10</b> en ${esc(bestExam.title)}`);
  }
  const topGame = games.slice().sort((a, b) => b.scorePct - a.scorePct)[0];
  if (topGame && topGame.scorePct >= 75) {
    highlights.push(`<b>${esc(topGame.name)}</b>: ${esc(topGame.stat)}`);
  }
  const streakDays = Number(c.streak) || 0;
  if (streakDays >= 2) {
    highlights.push(`<b>${streakDays} días</b> de racha activa`);
  }

  let bestOfWeek = '';
  if (highlights.length) {
    bestOfWeek = highlights.slice(0, 3).join(' · ') + '.';
  } else if (activeDays >= 1 || totalDoneNodes > 0) {
    bestOfWeek = 'Ha dado los primeros pasos esta semana. Con <b>10 minutos al día</b> consolidará el hábito y el progreso subirá rápido.';
  } else {
    bestOfWeek = '¡Todo listo para empezar! Completar la primera estación de cualquier misión toma solo 5 minutos.';
  }

  return {
    studentName: String(c.studentName || 'Alumna'),
    grade: String(c.grade || '6.º de Primaria'),
    weekRange: rangeLabel,
    weekKey: currentWk,
    overallPct,
    delta,
    totalDoneNodes,
    totalNodes,
    totalMasteredMissions,
    totalMissions,
    activeDays,
    weekSeconds,
    weekTimeFormatted: fmtDur(weekSeconds),
    weekAccuracyPct,
    isLowActivity,
    subjects,
    games,
    reviewPlan,
    bestOfWeek
  };
};

function ensureWeeklyCss() {
  if (typeof document === 'undefined' || document.getElementById('adv-wr-css')) return;
  const st = document.createElement('style');
  st.id = 'adv-wr-css';
  st.textContent = `
    .wr-wrap{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:1rem;text-align:left}
    .wr-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.11);border-radius:22px;overflow:hidden}
    .wr-head{padding:1.3rem 1.4rem;background:linear-gradient(135deg,#4c1d95,#9d174d);color:#fff}
    .wr-head-row{display:flex;align-items:center;gap:1.1rem;margin-top:.8rem;flex-wrap:wrap}
    .wr-low-note{padding:.65rem 1.2rem;background:rgba(245,158,11,.14);border-bottom:1px solid rgba(245,158,11,.28);font-size:.82rem;color:#fde68a}
    .wr-body{padding:1.2rem 1.3rem;display:flex;flex-direction:column;gap:1.25rem}
    .wr-sec-title{font-size:.73rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;opacity:.62;margin:0 0 .55rem}
    .wr-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}
    .wr-kpi{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:.65rem .45rem;text-align:center}
    .wr-kpi b{display:block;font-size:1.15rem;font-weight:900}
    .wr-kpi span{font-size:.73rem;opacity:.68}
    .wr-acc{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:.8rem .95rem}
    .wr-acc summary{list-style:none;cursor:pointer}
    .wr-acc summary::-webkit-details-marker{display:none}
    .wr-acc-chev{display:inline-block;transition:transform .2s;margin-right:.25rem}
    .wr-acc[open]>summary .wr-acc-chev{transform:rotate(90deg)}
    .wr-bar{height:8px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;margin:.45rem 0 .3rem}
    .wr-bar>i{display:block;height:100%;border-radius:999px}
    .wr-chip{display:inline-block;font-size:.72rem;font-weight:800;padding:.15rem .55rem;border-radius:999px;white-space:nowrap}
    .wr-inner{margin-top:.75rem;padding-top:.75rem;border-top:1px solid rgba(255,255,255,.09);display:flex;flex-direction:column;gap:.85rem}
    .wr-row{display:flex;align-items:center;justify-content:space-between;gap:.6rem;font-size:.82rem}
    .wr-dots{display:inline-flex;align-items:center;gap:4px}
    .wr-dot{width:9px;height:9px;border-radius:50%;display:inline-block}
    .wr-mbtn{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#e2e8f0;border-radius:8px;padding:.2rem .45rem;font-size:.72rem;font-weight:700;cursor:pointer}
    .wr-mbtn:hover{background:rgba(255,255,255,.16)}
    .wr-game{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:.75rem .9rem;display:flex;align-items:flex-start;justify-content:space-between;gap:.75rem}
    .wr-rev{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:.8rem .95rem;display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}
    .wr-rev-btn{border:none;color:#fff;font-weight:800;font-size:.78rem;padding:.55rem .85rem;border-radius:10px;cursor:pointer;white-space:nowrap}
    .wr-share-main{width:100%;border:none;border-radius:14px;padding:.85rem 1rem;background:#16a34a;color:#fff;font-weight:800;font-size:.92rem;cursor:pointer}
    .wr-share-main:hover{filter:brightness(1.06)}
    .wr-share-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem}
    .wr-share-sub{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#f8fafc;border-radius:12px;padding:.65rem .75rem;font-weight:700;font-size:.82rem;cursor:pointer}
    .wr-share-sub:hover{background:rgba(255,255,255,.11)}
    @media (max-width:480px){.wr-body{padding:1rem}.wr-head{padding:1.1rem}}
  `;
  document.head.appendChild(st);
}

function renderDotsHtml(flags, color) {
  return flags.map((v, idx) => {
    if (idx === 3) {
      return `<span title="Reto de Maestría" style="font-size:12px;line-height:1;color:${v ? '#fbbf24' : 'rgba(255,255,255,.25)'}">★</span>`;
    }
    return `<span class="wr-dot" title="Estación ${idx + 1}" style="background:${v ? color : 'rgba(255,255,255,.18)'}"></span>`;
  }).join('');
}

A.renderWeeklyReportHtml = function (ctx, opts) {
  ensureWeeklyCss();
  const options = opts || {};
  const reportKey = String(options.reportKey || 'default');
  const canPractice = options.canPractice !== false;
  const r = A.computeWeeklyReport(ctx);
  REPORTS[reportKey] = r;

  const dash = (314 * r.overallPct / 100).toFixed(1);
  const deltaText = r.delta === null
    ? 'Primera semana registrada · irá mostrando tu evolución'
    : (r.delta > 0 ? `▲ +${r.delta} puntos respecto a la semana anterior`
      : (r.delta < 0 ? `▼ ${r.delta} puntos respecto a la semana anterior` : 'Sin cambios respecto a la semana anterior'));

  const subjectsHtml = r.subjects.map(s => {
    const activeMissions = s.missions.filter(m => m.doneNodes > 0 || m.examCount > 0 || m.pendingFails > 0);
    const unstartedMissions = s.missions.filter(m => m.doneNodes === 0 && m.examCount === 0 && m.pendingFails === 0);

    const renderMissionRow = m => `
      <div class="wr-row" style="padding:.25rem 0">
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1" title="${esc(m.title)}">${esc(m.title)}</span>
        <span style="display:inline-flex;align-items:center;gap:.45rem;flex-shrink:0">
          <span class="wr-dots">${renderDotsHtml(m.nodeFlags, s.color)}</span>
          <span style="font-family:monospace;opacity:.75">${m.doneNodes}/4</span>
          <span style="font-weight:700;color:#fbbf24">⭐${m.stars}/12</span>
          ${canPractice ? `<button class="wr-mbtn" onclick="Adv.sfx && Adv.sfx.tap();Adv.openLibFromTrophy('${esc(s.key)}',${m.id})">Repasar</button>` : ''}
        </span>
      </div>`;

    const startedHtml = activeMissions.length
      ? activeMissions.map(renderMissionRow).join('')
      : `<div style="font-size:.78rem;opacity:.62">Todavía no ha iniciado ninguna misión de ${esc(s.short)}.</div>`;

    const unstartedHtml = unstartedMissions.length
      ? `<details style="margin-top:.25rem">
          <summary style="font-size:.76rem;opacity:.72;cursor:pointer">▸ Ver ${unstartedMissions.length} ${unstartedMissions.length === 1 ? 'misión aún sin empezar' : 'misiones aún sin empezar'} (0/4)</summary>
          <div style="margin-top:.35rem;display:flex;flex-direction:column;gap:.2rem">${unstartedMissions.map(renderMissionRow).join('')}</div>
        </details>`
      : '';

    return `<details class="wr-acc">
      <summary>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:.5rem">
          <div style="font-weight:800;font-size:.95rem"><span class="wr-acc-chev">▸</span>${s.icon} ${esc(s.short)}</div>
          <div style="display:flex;align-items:center;gap:.45rem">
            <span class="wr-chip" style="background:${s.status.color}22;color:${s.status.color}">${s.status.label}</span>
            <span style="font-weight:900;font-size:.95rem">${s.pct} %</span>
          </div>
        </div>
        <div class="wr-bar"><i style="width:${s.pct}%;background:${s.color}"></i></div>
        <div style="font-size:.76rem;opacity:.7">${s.masteredCount} de ${s.totalMissions} misiones dominadas · <b>${s.doneNodes}/${s.totalNodes}</b> pruebas</div>
      </summary>
      <div class="wr-inner">
        <div style="display:flex;flex-direction:column;gap:.4rem">
          <div style="font-size:.74rem;font-weight:800;opacity:.65">Bloques oficiales (Orden ECD/1112/2022)</div>
          ${s.blocks.map(b => `
            <div class="wr-row">
              <span style="min-width:0">${esc(b.name)} <span style="opacity:.55">(${b.doneNodes}/${b.totalNodes})</span></span>
              <span style="display:inline-flex;align-items:center;gap:.4rem;flex-shrink:0">
                <span class="wr-chip" style="background:${b.status.color}22;color:${b.status.color}">${b.status.label}</span>
                <b>${b.pct} %</b>
              </span>
            </div>`).join('')}
        </div>
        <div style="display:flex;flex-direction:column;gap:.3rem;border-top:1px solid rgba(255,255,255,.08);padding-top:.65rem">
          <div style="font-size:.74rem;font-weight:800;opacity:.65">Pruebas por misión (3 estaciones + ★ Reto de Maestría)</div>
          ${startedHtml}
          ${unstartedHtml}
        </div>
      </div>
    </details>`;
  }).join('');

  const gamesHtml = r.games.length
    ? r.games.map(g => `
      <div class="wr-game">
        <div style="min-width:0">
          <div style="font-weight:800;font-size:.9rem">${g.icon} ${esc(g.name)} ${g.inLastWeek ? '' : '<span style="font-size:.7rem;opacity:.6;font-weight:600">(sesiones previas)</span>'}</div>
          <div style="font-size:.8rem;margin-top:.15rem">${esc(g.stat)}</div>
          <div style="font-size:.75rem;opacity:.68;margin-top:.1rem">${esc(g.sub)}</div>
        </div>
        <span class="wr-chip" style="background:${g.badge.color}22;color:${g.badge.color};flex-shrink:0">${esc(g.badge.label)}</span>
      </div>`).join('')
    : `<div style="font-size:.82rem;opacity:.7;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:.8rem .95rem">Aún no ha jugado a los minijuegos de <b>Aprendo Jugando</b> (Calcula, Ortografía, Vocabulario, Soluciones, Memoria o Explora).</div>`;

  const reviewHtml = r.reviewPlan.map(item => {
    const col = item.severity === 'high' ? '#ef4444' : '#f59e0b';
    const actionBtn = canPractice
      ? `<button class="wr-rev-btn" style="background:${col}" onclick="Adv.sfx && Adv.sfx.tap();Adv.openLibFromTrophy('${esc(item.subjectKey)}',${item.missionId})">Practicar juntos</button>`
      : `<button class="wr-rev-btn" style="background:${col}" onclick="app && app.impersonateStudent && app.impersonateStudent('${esc(r.studentName)}')">Ver como alumna</button>`;
    return `<div class="wr-rev" style="border-color:${col}55">
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:.9rem">${esc(item.title)}</div>
        <div style="font-size:.78rem;opacity:.75;margin-top:.15rem">${esc(item.subjectShort)} · ${esc(item.reason)}</div>
      </div>
      ${actionBtn}
    </div>`;
  }).join('');

  return `<div class="wr-wrap" id="wr-root-${esc(reportKey)}">
    <div class="wr-card">
      <div class="wr-head">
        <div style="font-size:.78rem;opacity:.85">Informe semanal · ${esc(r.weekRange)}</div>
        <div style="font-size:1.35rem;font-weight:900;margin-top:.15rem">${esc(r.studentName)} · ${esc(r.grade)}</div>
        <div class="wr-head-row">
          <svg width="94" height="94" viewBox="0 0 120 120" style="flex-shrink:0">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.24)" stroke-width="12"/>
            <circle cx="60" cy="60" r="50" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"
              transform="rotate(-90 60 60)" stroke-dasharray="${dash} 314"/>
            <text x="60" y="68" text-anchor="middle" font-size="25" font-weight="800" fill="#fff">${r.overallPct} %</text>
          </svg>
          <div style="min-width:0;flex:1">
            <div style="font-size:.96rem;font-weight:800;line-height:1.35">Domina el ${r.overallPct} % del temario oficial de 6.º</div>
            <div style="font-size:.82rem;font-weight:700;margin-top:.25rem;opacity:.95">${r.totalDoneNodes} de ${r.totalNodes} pruebas completadas · ${r.totalMasteredMissions}/${r.totalMissions} misiones</div>
            <div style="font-size:.77rem;margin-top:.2rem;opacity:.85">${esc(deltaText)}</div>
          </div>
        </div>
      </div>

      ${r.isLowActivity ? `<div class="wr-low-note"><b>Pocos datos esta semana.</b> El porcentaje es orientativo; mejorará conforme acumule práctica.</div>` : ''}

      <div class="wr-body">
        <section>
          <h3 class="wr-sec-title">Esta semana</h3>
          <div class="wr-kpis">
            <div class="wr-kpi"><b>${r.activeDays} / 7</b><span>días activos</span></div>
            <div class="wr-kpi"><b>${esc(r.weekTimeFormatted)}</b><span>de estudio</span></div>
            <div class="wr-kpi"><b>${r.weekAccuracyPct !== null ? `${r.weekAccuracyPct} %` : '—'}</b><span>aciertos</span></div>
          </div>
        </section>

        <section>
          <h3 class="wr-sec-title">Temario oficial y pruebas por misión</h3>
          <div style="display:flex;flex-direction:column;gap:.55rem">${subjectsHtml}</div>
          <p style="font-size:.75rem;opacity:.62;margin:.45rem 0 0">Toca cada asignatura para ver los bloques de la Orden ECD/1112/2022 y las 4 pruebas (3 estaciones + ★ Reto) de cada misión.</p>
        </section>

        <section>
          <h3 class="wr-sec-title">Cómo le va en los juegos (Aprendo Jugando)</h3>
          <div style="display:flex;flex-direction:column;gap:.5rem">${gamesHtml}</div>
        </section>

        <section>
          <h3 class="wr-sec-title">Para repasar este fin de semana</h3>
          <div style="display:flex;flex-direction:column;gap:.55rem">${reviewHtml}</div>
        </section>

        <section>
          <h3 class="wr-sec-title">Lo mejor de la semana</h3>
          <div style="background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.25);border-radius:14px;padding:.8rem .95rem;font-size:.86rem;line-height:1.45">${r.bestOfWeek}</div>
        </section>

        <section style="display:flex;flex-direction:column;gap:.55rem">
          <button class="wr-share-main" onclick="Adv.shareWeeklyReportWhatsApp('${esc(reportKey)}')">📲 Enviar informe por WhatsApp</button>
          <div class="wr-share-grid">
            <button class="wr-share-sub" onclick="Adv.downloadWeeklyReportPng('${esc(reportKey)}')">🖼️ Guardar como imagen</button>
            <button class="wr-share-sub" onclick="Adv.printWeeklyReportPdf('${esc(reportKey)}')">📄 Descargar PDF</button>
          </div>
        </section>

        <details class="wr-acc" style="padding:.7rem .9rem">
          <summary style="font-size:.8rem;font-weight:700"><span class="wr-acc-chev">▸</span> ¿Cómo se calcula el dominio?</summary>
          <div style="margin-top:.55rem;font-size:.77rem;opacity:.78;line-height:1.5;display:flex;flex-direction:column;gap:.3rem">
            <div>Cada misión tiene <b>4 pruebas</b> (3 estaciones + Reto de Maestría = 12 estrellas).</div>
            <div>Si ha hecho simulacros de esa misión, el dominio combina <b>estrellas (60 %)</b> y <b>nota media de simulacros (40 %)</b>, restando hasta <b>20 puntos</b> si tiene fallos sin repasar en el buzón.</div>
            <div>Si aún no ha hecho simulacro, cuenta sus estrellas menos los fallos sin repasar. Cada asignatura promedia sus misiones, y cada bloque oficial promedia las misiones que lo trabajan.</div>
          </div>
        </details>
      </div>
    </div>
  </div>`;
};

A.buildWeeklyReportText = function (report) {
  if (!report) return '';
  const lines = [
    `📊 *Informe semanal de ${report.studentName}* (${report.grade})`,
    `📅 Semana: ${report.weekRange}`,
    `🎯 *Dominio de 6.º:* ${report.overallPct} % (${report.totalDoneNodes}/${report.totalNodes} pruebas · ${report.totalMasteredMissions}/${report.totalMissions} misiones)`,
    `⏱️ Esta semana: ${report.activeDays}/7 días · ${report.weekTimeFormatted}${report.weekAccuracyPct !== null ? ` · ${report.weekAccuracyPct} % aciertos` : ''}`,
    '',
    '*Por asignatura:*'
  ];
  report.subjects.forEach(s => {
    lines.push(`${s.icon} ${s.short}: ${s.pct} % (${s.doneNodes}/${s.totalNodes} pruebas)`);
  });
  if (report.games.length) {
    lines.push('', '*En los juegos:*');
    report.games.slice(0, 4).forEach(g => {
      lines.push(`${g.icon} ${g.name}: ${g.stat}`);
    });
  }
  if (report.reviewPlan.length) {
    lines.push('', '*Para repasar este fin de semana:*');
    report.reviewPlan.forEach(item => {
      lines.push(`• ${item.title} (${item.subjectShort}): ${item.reason}`);
    });
  }
  return lines.join('\n');
};

A.shareWeeklyReportWhatsApp = function (reportKey) {
  const r = REPORTS[reportKey];
  if (!r) return;
  const text = A.buildWeeklyReportText(r);
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    navigator.share({ title: `Informe semanal de ${r.studentName}`, text }).catch(() => {
      if (typeof window !== 'undefined') window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
    return;
  }
  if (typeof window !== 'undefined') {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    if (A.toast) A.toast('📲 Informe listo para WhatsApp', 'También hemos copiado el resumen al portapapeles.');
  }
};

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapTextLines(ctx, text, maxW) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let cur = '';
  words.forEach(w => {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  });
  if (cur) lines.push(cur);
  return lines;
}

A.downloadWeeklyReportPng = function (reportKey) {
  const r = REPORTS[reportKey];
  if (!r || typeof document === 'undefined') return;
  const W = 1080, H = 1560;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Fondo oscuro
  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 0, W, H);

  // Cabecera degradada
  const grad = ctx.createLinearGradient(0, 0, W, 360);
  grad.addColorStop(0, '#4c1d95');
  grad.addColorStop(1, '#9d174d');
  ctx.fillStyle = grad;
  drawRoundedRect(ctx, 48, 48, W - 96, 310, 34);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '600 26px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Informe semanal · ${r.weekRange}`, 92, 108);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${r.studentName} · ${r.grade}`, 92, 162);

  // Anillo porcentaje
  const cx = 166, cy = 266, rad = 64;
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * r.overallPct / 100));
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 34px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${r.overallPct}%`, cx, cy + 12);
  ctx.textAlign = 'left';

  ctx.font = '700 32px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Domina el ${r.overallPct} % del temario oficial de 6.º`, 264, 248);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = '600 25px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${r.totalDoneNodes} de ${r.totalNodes} pruebas completadas · ${r.totalMasteredMissions}/${r.totalMissions} misiones`, 264, 290);
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${r.activeDays}/7 días activos · ${r.weekTimeFormatted} estudio${r.weekAccuracyPct !== null ? ` · ${r.weekAccuracyPct} % aciertos` : ''}`, 264, 328);

  // Asignaturas
  let y = 415;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('TEMARIO OFICIAL POR ASIGNATURA (ORDEN ECD/1112/2022)', 64, y);
  y += 28;

  r.subjects.forEach(s => {
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    drawRoundedRect(ctx, 48, y, W - 96, 108, 22);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${s.icon} ${s.short}`, 78, y + 42);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${s.masteredCount}/${s.totalMissions} misiones · ${s.doneNodes}/${s.totalNodes} pruebas`, 310, y + 42);

    ctx.fillStyle = s.status.color;
    ctx.textAlign = 'right';
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${s.pct} %`, W - 78, y + 42);
    ctx.textAlign = 'left';

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    drawRoundedRect(ctx, 78, y + 66, W - 156, 16, 8);
    ctx.fill();
    if (s.pct > 0) {
      ctx.fillStyle = s.color;
      drawRoundedRect(ctx, 78, y + 66, Math.max(16, (W - 156) * s.pct / 100), 16, 8);
      ctx.fill();
    }
    y += 122;
  });

  // Juegos
  y += 18;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('CÓMO LE VA EN LOS JUEGOS (APRENDO JUGANDO)', 64, y);
  y += 24;
  if (r.games.length) {
    r.games.slice(0, 3).forEach(g => {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      drawRoundedRect(ctx, 48, y, W - 96, 76, 18);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(`${g.icon} ${g.name}`, 76, y + 34);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 21px system-ui, -apple-system, sans-serif';
      ctx.fillText(g.stat, 76, y + 62);
      ctx.fillStyle = g.badge.color;
      ctx.textAlign = 'right';
      ctx.font = '800 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(g.badge.label, W - 76, y + 46);
      ctx.textAlign = 'left';
      y += 88;
    });
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    drawRoundedRect(ctx, 48, y, W - 96, 68, 18);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('Aún no ha jugado a los minijuegos de Aprendo Jugando.', 76, y + 42);
    y += 82;
  }

  // Repasar
  y += 18;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('PARA REPASAR ESTE FIN DE SEMANA', 64, y);
  y += 24;
  r.reviewPlan.slice(0, 2).forEach(item => {
    ctx.fillStyle = 'rgba(245,158,11,0.12)';
    drawRoundedRect(ctx, 48, y, W - 96, 86, 18);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${item.title} (${item.subjectShort})`, 76, y + 34);
    ctx.fillStyle = '#fde68a';
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    const lines = wrapTextLines(ctx, item.reason, W - 156);
    ctx.fillText(lines[0] || '', 76, y + 65);
    y += 98;
  });

  // Pie
  ctx.fillStyle = '#64748b';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Lara · Plataforma de Aprendizaje (6.º de Primaria, Aragón)', W / 2, H - 36);

  const safeName = r.studentName.toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'alumna';
  const fileName = `informe-lara-${safeName}-${r.weekKey}.png`;

  canvas.toBlob(function (blob) {
    if (!blob) return;
    if (typeof navigator !== 'undefined' && typeof File === 'function' && navigator.canShare) {
      try {
        const file = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], title: `Informe semanal de ${r.studentName}` }).catch(() => {});
          return;
        }
      } catch {}
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    if (A.toast) A.toast('🖼️ Imagen descargada', `Guardada como ${fileName}`);
  }, 'image/png');
};

A.printWeeklyReportPdf = function (reportKey) {
  const r = REPORTS[reportKey];
  if (!r || typeof document === 'undefined') return;
  const subRows = r.subjects.map(s => {
    const blocksHtml = s.blocks.map(b => `<li><b>${esc(b.name)}:</b> ${b.pct} % (${b.status.label} · ${b.doneNodes}/${b.totalNodes} pruebas)</li>`).join('');
    const started = s.missions.filter(m => m.doneNodes > 0 || m.examCount > 0 || m.pendingFails > 0);
    const mHtml = started.length
      ? started.map(m => `${esc(m.title)} (${m.doneNodes}/4 pruebas, ⭐ ${m.stars}/12)`).join(' · ')
      : 'Sin misiones iniciadas aún';
    return `<div class="box">
      <div class="row"><b>${s.icon} ${esc(s.short)}</b><span><b>${s.pct} %</b> · ${s.status.label} (${s.masteredCount}/${s.totalMissions} misiones · ${s.doneNodes}/${s.totalNodes} pruebas)</span></div>
      <ul>${blocksHtml}</ul>
      <div class="muted"><b>Pruebas iniciadas:</b> ${mHtml}</div>
    </div>`;
  }).join('');

  const gamesHtml = r.games.length
    ? `<ul>${r.games.map(g => `<li><b>${g.icon} ${esc(g.name)}:</b> ${esc(g.stat)} — ${esc(g.sub)} (${esc(g.badge.label)})</li>`).join('')}</ul>`
    : '<p class="muted">Sin partidas registradas en Aprendo Jugando.</p>';

  const revHtml = `<ul>${r.reviewPlan.map(it => `<li><b>${esc(it.title)} (${esc(it.subjectShort)}):</b> ${esc(it.reason)}</li>`).join('')}</ul>`;

  const docHtml = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Informe semanal · ${esc(r.studentName)}</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;margin:24px;line-height:1.45;font-size:13px}
    h1{margin:0 0 4px;font-size:22px} h2{margin:18px 0 8px;font-size:14px;text-transform:uppercase;color:#475569;border-bottom:1px solid #cbd5e1;padding-bottom:4px}
    .hero{background:#f5f3ff;border:1px solid #ddd6fe;border-radius:12px;padding:14px 16px;margin-bottom:14px}
    .kpis{display:flex;gap:12px;margin:10px 0}.kpi{flex:1;border:1px solid #e2e8f0;border-radius:8px;padding:8px;text-align:center}
    .box{border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;margin-bottom:8px;page-break-inside:avoid}
    .row{display:flex;justify-content:space-between;gap:8px;margin-bottom:4px}
    ul{margin:4px 0 6px 18px;padding:0}.muted{color:#475569;font-size:12px}
    @media print{body{margin:12px}}
  </style></head><body>
    <div class="hero">
      <div class="muted">Informe semanal · ${esc(r.weekRange)}</div>
      <h1>${esc(r.studentName)} · ${esc(r.grade)}</h1>
      <div><b>Dominio del temario oficial de 6.º: ${r.overallPct} %</b> (${r.totalDoneNodes} de ${r.totalNodes} pruebas · ${r.totalMasteredMissions}/${r.totalMissions} misiones dominadas)</div>
    </div>
    <div class="kpis">
      <div class="kpi"><b>${r.activeDays} / 7</b><div class="muted">Días activos</div></div>
      <div class="kpi"><b>${esc(r.weekTimeFormatted)}</b><div class="muted">Tiempo de estudio</div></div>
      <div class="kpi"><b>${r.weekAccuracyPct !== null ? `${r.weekAccuracyPct} %` : '—'}</b><div class="muted">Aciertos</div></div>
    </div>
    <h2>Temario oficial y pruebas por asignatura</h2>${subRows}
    <h2>Cómo le va en los juegos</h2>${gamesHtml}
    <h2>Para repasar este fin de semana</h2>${revHtml}
    <h2>Lo mejor de la semana</h2><p>${r.bestOfWeek}</p>
    <p class="muted" style="margin-top:16px">Generado desde Lara Platform · Currículo oficial Orden ECD/1112/2022 (Aragón).</p>
  </body></html>`;

  const w = typeof window !== 'undefined' && window.open ? window.open('', '_blank', 'width=840,height=920') : null;
  if (w) {
    w.document.open();
    w.document.write(docHtml);
    w.document.close();
    setTimeout(() => { try { w.focus(); w.print(); } catch {} }, 250);
    return;
  }
  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  document.body.appendChild(iframe);
  const idoc = iframe.contentWindow && iframe.contentWindow.document;
  if (idoc) {
    idoc.open(); idoc.write(docHtml); idoc.close();
    setTimeout(() => {
      try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch {}
      setTimeout(() => iframe.remove(), 2000);
    }, 250);
  }
};

})();
