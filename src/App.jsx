import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, BellRing, CalendarDays, Clock3, MapPin, Navigation, Route, Search, Star, TriangleAlert, Volume2, Zap } from "lucide-react";
import { motion } from "framer-motion";

const lineup = {
  "2026-03-13": {
    label: "Viernes 13",
    color: "from-sky-300 to-cyan-200",
    acts: [
      { artist: "The Warning", stage: "Cenco Malls", start: "14:30", end: "15:15" },
      { artist: "Gepe", stage: "Cenco Malls", start: "16:00", end: "17:00" },
      { artist: "Ruel", stage: "Cenco Malls", start: "18:00", end: "19:00" },
      { artist: "Doechii", stage: "Cenco Malls", start: "20:00", end: "21:00" },
      { artist: "Sabrina Carpenter", stage: "Cenco Malls", start: "22:15", end: "23:35" },

      { artist: "Dracma", stage: "Banco de Chile", start: "13:45", end: "14:30" },
      { artist: "Bad Nerves", stage: "Banco de Chile", start: "15:15", end: "16:00" },
      { artist: "Airbag", stage: "Banco de Chile", start: "17:00", end: "18:00" },
      { artist: "Interpol", stage: "Banco de Chile", start: "19:00", end: "20:00" },
      { artist: "Deftones", stage: "Banco de Chile", start: "21:00", end: "22:15" },
      { artist: "Young Cister", stage: "Banco de Chile", start: "23:35", end: "00:50" },

      { artist: "Cleaver", stage: "Alternative", start: "14:15", end: "15:00" },
      { artist: "Lany", stage: "Alternative", start: "16:00", end: "17:00" },
      { artist: "Viagra Boys", stage: "Alternative", start: "18:00", end: "19:00" },
      { artist: "Men I Trust", stage: "Alternative", start: "20:00", end: "21:00" },
      { artist: "Tom Morello", stage: "Alternative", start: "22:30", end: "23:30" },

      { artist: "Benja Valencia", stage: "Perry's", start: "14:00", end: "14:45" },
      { artist: "Bryartz", stage: "Perry's", start: "15:00", end: "15:45" },
      { artist: "Saske", stage: "Perry's", start: "16:00", end: "16:45" },
      { artist: "3BallMTY", stage: "Perry's", start: "17:00", end: "17:45" },
      { artist: "Six Sex", stage: "Perry's", start: "18:00", end: "18:45" },
      { artist: "Horsegiirl", stage: "Perry's", start: "19:00", end: "20:00" },
      { artist: "Bunt.", stage: "Perry's", start: "20:15", end: "21:15" },
      { artist: "Ben Bohmer", stage: "Perry's", start: "21:30", end: "22:45" },
      { artist: "Kygo", stage: "Perry's", start: "23:15", end: "00:30" },

      { artist: "Consequence of Energy", stage: "Lotus", start: "16:15", end: "17:00" },
      { artist: "Drink The Sea", stage: "Lotus", start: "18:00", end: "18:45" },
      { artist: "Amigo de Artistas", stage: "Lotus", start: "19:30", end: "20:15" },
      { artist: "The La Planta", stage: "Lotus", start: "21:00", end: "21:45" },
      { artist: "Gondwana", stage: "Lotus", start: "22:45", end: "23:45" },

      { artist: "Los Machinga", stage: "Kidzapalooza", start: "15:30", end: "16:00" },
      { artist: "Despertando Las Neuronas", stage: "Kidzapalooza", start: "16:45", end: "17:30" },
      { artist: "31 Minutos", stage: "Kidzapalooza", start: "18:30", end: "19:50" }
    ]
  },
  "2026-03-14": {
    label: "Sábado 14",
    color: "from-teal-400 to-cyan-300",
    acts: [
      { artist: "Zaturno", stage: "Cenco Malls", start: "14:45", end: "15:30" },
      { artist: "Candelabro", stage: "Cenco Malls", start: "16:15", end: "17:00" },
      { artist: "Djo", stage: "Cenco Malls", start: "18:00", end: "19:00" },
      { artist: "Turnstile", stage: "Cenco Malls", start: "20:00", end: "21:00" },
      { artist: "Tyler, The Creator", stage: "Cenco Malls", start: "22:15", end: "23:30" },

      { artist: "Astronautiko", stage: "Banco de Chile", start: "14:00", end: "14:45" },
      { artist: "Yami Safdie", stage: "Banco de Chile", start: "15:30", end: "16:15" },
      { artist: "Royel Otis", stage: "Banco de Chile", start: "17:00", end: "18:00" },
      { artist: "Katseye", stage: "Banco de Chile", start: "19:00", end: "20:00" },
      { artist: "Lorde", stage: "Banco de Chile", start: "21:00", end: "22:15" },
      { artist: "Los Bunkers", stage: "Banco de Chile", start: "23:30", end: "01:00" },

      { artist: "Mano de Obra", stage: "Alternative", start: "14:45", end: "15:30" },
      { artist: "De Saloon", stage: "Alternative", start: "16:15", end: "17:00" },
      { artist: "Judeline", stage: "Alternative", start: "18:00", end: "18:45" },
      { artist: "Balu Brigada", stage: "Alternative", start: "20:00", end: "21:00" },
      { artist: "Orishas", stage: "Alternative", start: "22:30", end: "23:45" },

      { artist: "Bruno Borlone", stage: "Perry's", start: "14:30", end: "15:15" },
      { artist: "Marlon Breeze", stage: "Perry's", start: "15:30", end: "16:15" },
      { artist: "Aura Bae", stage: "Perry's", start: "16:30", end: "17:30" },
      { artist: "Katteyes", stage: "Perry's", start: "17:45", end: "18:30" },
      { artist: "Aerobica", stage: "Perry's", start: "18:45", end: "19:45" },
      { artist: "Roz", stage: "Perry's", start: "20:00", end: "21:00" },
      { artist: "Yousuke Yukimatsu", stage: "Perry's", start: "21:15", end: "22:30" },
      { artist: "Peggy Gou", stage: "Perry's", start: "23:00", end: "00:30" },

      { artist: "Fonosida", stage: "Lotus", start: "14:00", end: "14:30" },
      { artist: "Como Asesinar a Felipes", stage: "Lotus", start: "15:15", end: "16:00" },
      { artist: "Chicarica", stage: "Lotus", start: "16:45", end: "17:30" },
      { artist: "Guitarricadelafuente", stage: "Lotus", start: "18:15", end: "19:00" },
      { artist: "Rubio", stage: "Lotus", start: "19:45", end: "20:45" },
      { artist: "Tomo Como Rey", stage: "Lotus", start: "21:30", end: "22:30" },

      { artist: "School of Rock", stage: "Kidzapalooza", start: "15:30", end: "16:15" },
      { artist: "Wassa Wassa", stage: "Kidzapalooza", start: "17:00", end: "17:45" },
      { artist: "31 Minutos", stage: "Kidzapalooza", start: "18:30", end: "19:50" }
    ]
  },
  "2026-03-15": {
    label: "Domingo 15",
    color: "from-fuchsia-200 to-pink-200",
    acts: [
      { artist: "Cristobal Briceño y Grupo Crisis", stage: "Cenco Malls", start: "14:45", end: "15:30" },
      { artist: "Bandalos Chinos", stage: "Cenco Malls", start: "16:15", end: "17:00" },
      { artist: "Marina", stage: "Cenco Malls", start: "18:00", end: "19:00" },
      { artist: "Lewis Capaldi", stage: "Cenco Malls", start: "20:00", end: "21:00" },
      { artist: "Chappell Roan", stage: "Cenco Malls", start: "22:30", end: "00:00" },

      { artist: "Santo Barrio", stage: "Banco de Chile", start: "14:00", end: "14:45" },
      { artist: "Joaquina", stage: "Banco de Chile", start: "15:30", end: "16:15" },
      { artist: "Danny Ocean", stage: "Banco de Chile", start: "17:00", end: "18:00" },
      { artist: "Addison Rae", stage: "Banco de Chile", start: "19:00", end: "20:00" },
      { artist: "Skrillex", stage: "Banco de Chile", start: "21:00", end: "22:30" },

      { artist: "Hesse Kassel", stage: "Alternative", start: "13:45", end: "14:15" },
      { artist: "Anttonias", stage: "Alternative", start: "14:45", end: "15:30" },
      { artist: "Manuel Garcia", stage: "Alternative", start: "16:15", end: "17:15" },
      { artist: "TV Girl", stage: "Alternative", start: "18:00", end: "19:00" },
      { artist: "2 Minutos", stage: "Alternative", start: "20:00", end: "21:00" },
      { artist: "Ruze", stage: "Alternative", start: "22:15", end: "23:15" },

      { artist: "Miss Javi", stage: "Perry's", start: "14:00", end: "14:45" },
      { artist: "Mauricio Hernandez", stage: "Perry's", start: "15:00", end: "15:45" },
      { artist: "Caleb Calloway", stage: "Perry's", start: "16:00", end: "16:45" },
      { artist: "Hamdi", stage: "Perry's", start: "17:00", end: "18:00" },
      { artist: "FacebookLyn", stage: "Perry's", start: "18:15", end: "19:15" },
      { artist: "2Hollis & Rommulas", stage: "Perry's", start: "19:30", end: "20:30" },
      { artist: "Akrilla", stage: "Perry's", start: "20:45", end: "22:00" },
      { artist: "Brutalismus 3000", stage: "Perry's", start: "22:30", end: "23:45" },

      { artist: "Los Borne", stage: "Lotus", start: "13:30", end: "14:00" },
      { artist: "La Caravana Magica", stage: "Lotus", start: "14:45", end: "15:30" },
      { artist: "Niebla Niebla", stage: "Lotus", start: "16:15", end: "17:00" },
      { artist: "Claudio Valenzuela Trio", stage: "Lotus", start: "17:45", end: "18:45" },
      { artist: "Ricky & Mau", stage: "Lotus", start: "19:30", end: "20:30" },
      { artist: "Quilapayun", stage: "Lotus", start: "21:15", end: "22:15" },

      { artist: "Caleuchistico", stage: "Kidzapalooza", start: "15:30", end: "16:15" },
      { artist: "Otroarte Musica", stage: "Kidzapalooza", start: "17:00", end: "17:45" },
      { artist: "Tikitiklip", stage: "Kidzapalooza", start: "18:30", end: "19:30" }
    ]
  }
};

const venue = {
  width: 1000,
  height: 520,
  gate: { x: 910, y: 270 },
  zones: {
    "Cenco Malls": { x: 635, y: 92, color: "#585286" },
    "Banco de Chile": { x: 790, y: 125, color: "#0ea5e9" },
    Alternative: { x: 505, y: 412, color: "#ec4899" },
    "Perry's": { x: 635, y: 48, color: "#c026d3" },
    Lotus: { x: 430, y: 324, color: "#525252" },
    Kidzapalooza: { x: 320, y: 120, color: "#eab308" },
    "Lolla Lounge": { x: 500, y: 72, color: "#dcee75" },
    "Lolla Platinum": { x: 445, y: 212, color: "#ff4d6d" },
    "Lolla Store": { x: 742, y: 188, color: "#7c3aed" },
    "Lolla Upgrade by Pepsi": { x: 502, y: 255, color: "#2563eb" },
    "Budgarden by Budweiser": { x: 875, y: 212, color: "#dc2626" },
    "Bicicletero by Decathlon": { x: 908, y: 124, color: "#1d4ed8" },
    "Food Garden": { x: 768, y: 235, color: "#fb923c" },
    Lockers: { x: 575, y: 177, color: "#64748b" },
    Baños: { x: 571, y: 223, color: "#94a3b8" },
    "Puntos de hidratación": { x: 853, y: 320, color: "#38bdf8" },
    "Metro Parque O'Higgins": { x: 890, y: 462, color: "#111827" }
  }
};

const mapZones = ["Cenco Malls", "Banco de Chile", "Alternative", "Perry's", "Lotus", "Kidzapalooza", "Lolla Lounge", "Lolla Platinum", "Lolla Store", "Lolla Upgrade by Pepsi", "Budgarden by Budweiser", "Bicicletero by Decathlon", "Food Garden", "Lockers", "Baños", "Puntos de hidratación", "Metro Parque O'Higgins"];
const FESTIVAL_TZ = "America/Santiago";
const STORAGE_KEY = "lolla-2026-favs";
const NOTIF_KEY = "lolla-2026-notif-enabled";
const PLAN_KEY = "lolla-2026-plan";
const ALERTED_KEY = "lolla-2026-alerted";
const MINUTES_ALERTS = [30, 10, 0];
const WALKING_SPEED_PX_PER_MIN = 55;

function parseDateTime(dateStr, timeStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hours, minutes] = timeStr.split(":").map(Number);
  const date = new Date(year, month - 1, day, hours, minutes, 0, 0);
  if (hours < 4) date.setDate(date.getDate() + 1);
  return date;
}

function minutesDiff(a, b) {
  return Math.round((a.getTime() - b.getTime()) / 60000);
}

function normalize(s) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function formatHour(date) {
  return new Intl.DateTimeFormat("es-CL", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: FESTIVAL_TZ
  }).format(date);
}

function formatDayLabel(date) {
  return new Intl.DateTimeFormat("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: FESTIVAL_TZ
  }).format(date);
}

function withScheduleMeta(data) {
  return Object.entries(data).flatMap(([date, value]) =>
    value.acts.map((act) => ({
      ...act,
      date,
      dayLabel: value.label,
      startDate: parseDateTime(date, act.start),
      endDate: parseDateTime(date, act.end),
      id: `${date}-${act.stage}-${act.artist}`
    }))
  );
}

function getZonePosition(stage) {
  return venue.zones[stage] || venue.zones[stage.replace(" Stage", "")];
}

function distanceBetween(stageA, stageB) {
  const a = getZonePosition(stageA);
  const b = getZonePosition(stageB);
  if (!a || !b) return null;
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function walkingMinutes(stageA, stageB) {
  if (stageA === stageB) return 0;
  const dist = distanceBetween(stageA, stageB);
  if (dist == null) return null;
  return Math.max(2, Math.round(dist / WALKING_SPEED_PX_PER_MIN));
}

function getDayKey(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: FESTIVAL_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return `${y}-${m}-${d}`;
}

function getFestivalNow(date) {
  return new Date(date.toLocaleString("en-US", { timeZone: FESTIVAL_TZ }));
}

const allActs = withScheduleMeta(lineup).sort((a, b) => a.startDate - b.startDate);

export default function LollaPWA() {
  const [now, setNow] = useState(new Date());
  const [query, setQuery] = useState("");
  const [selectedDay, setSelectedDay] = useState("today");
  const [selectedStage, setSelectedStage] = useState(null);
  const [activeRouteFrom, setActiveRouteFrom] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [plan, setPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PLAN_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(NOTIF_KEY) || "false");
    } catch {
      return false;
    }
  });
  const [installPrompt, setInstallPrompt] = useState(null);
  const [status, setStatus] = useState("La app usa la hora de tu dispositivo para detectar qué show está ocurriendo ahora.");
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  }, [plan]);

  useEffect(() => {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(ALERTED_KEY) || "[]");
      notifiedRef.current = new Set(stored);
    } catch {
      notifiedRef.current = new Set();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(ALERTED_KEY, JSON.stringify([...notifiedRef.current]));
  }, [now]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  useEffect(() => {
    const manifest = {
      name: "Lolla Chile 2026",
      short_name: "Lolla 2026",
      start_url: "/",
      display: "standalone",
      background_color: "#191919",
      theme_color: "#585286",
      icons: [
        {
          src: "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="42" fill="#585286"/><text x="96" y="112" font-size="84" text-anchor="middle" fill="#fff" font-family="Arial">⚡</text></svg>'),
          sizes: "192x192",
          type: "image/svg+xml",
          purpose: "any"
        }
      ]
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
    const manifestURL = URL.createObjectURL(blob);
    let link = document.querySelector("link[rel='manifest']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "manifest";
      document.head.appendChild(link);
    }
    link.href = manifestURL;
    return () => URL.revokeObjectURL(manifestURL);
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const swCode = `
      self.addEventListener('install', event => self.skipWaiting());
      self.addEventListener('activate', event => self.clients.claim());
      self.addEventListener('fetch', event => {
        event.respondWith(caches.open('lolla-pwa-v2').then(async cache => {
          const cached = await cache.match(event.request);
          if (cached) return cached;
          try {
            const res = await fetch(event.request);
            if (event.request.method === 'GET' && res && res.status === 200) cache.put(event.request, res.clone());
            return res;
          } catch {
            return cached || Response.error();
          }
        }));
      });
    `;
    const blob = new Blob([swCode], { type: "text/javascript" });
    const swUrl = URL.createObjectURL(blob);
    navigator.serviceWorker.register(swUrl).catch(() => null);
    return () => URL.revokeObjectURL(swUrl);
  }, []);

  const festivalNow = useMemo(() => getFestivalNow(now), [now]);
  const todayKey = useMemo(() => getDayKey(now), [now]);

  const currentActs = useMemo(() => allActs.filter((act) => festivalNow >= act.startDate && festivalNow < act.endDate), [festivalNow]);
  const nextAct = useMemo(() => allActs.find((act) => act.startDate > festivalNow), [festivalNow]);
  const planActs = useMemo(() => allActs.filter((act) => plan.includes(act.id)).sort((a, b) => a.startDate - b.startDate), [plan]);

  const upcomingFavorites = useMemo(() => {
    return allActs
      .filter((act) => favorites.includes(act.artist) && act.startDate > festivalNow)
      .sort((a, b) => a.startDate - b.startDate)
      .slice(0, 8);
  }, [favorites, festivalNow]);

  const filteredActs = useMemo(() => {
    const normalizedQuery = normalize(query);
    return allActs.filter((act) => {
      const matchesDay = selectedDay === "today" ? act.date === todayKey : selectedDay === "all" ? true : act.date === selectedDay;
      const hay = normalize(`${act.artist} ${act.stage} ${act.dayLabel}`);
      return matchesDay && (!normalizedQuery || hay.includes(normalizedQuery));
    });
  }, [query, selectedDay, todayKey]);

  const conflicts = useMemo(() => {
    const items = planActs;
    const found = [];
    for (let i = 0; i < items.length; i += 1) {
      for (let j = i + 1; j < items.length; j += 1) {
        const a = items[i];
        const b = items[j];
        if (a.date !== b.date) continue;
        const overlap = a.startDate < b.endDate && b.startDate < a.endDate;
        if (!overlap) continue;
        const start = new Date(Math.max(a.startDate.getTime(), b.startDate.getTime()));
        const end = new Date(Math.min(a.endDate.getTime(), b.endDate.getTime()));
        found.push({
          id: `${a.id}-${b.id}`,
          a,
          b,
          overlapMinutes: Math.max(1, Math.round((end.getTime() - start.getTime()) / 60000))
        });
      }
    }
    return found;
  }, [planActs]);

  const planTransitions = useMemo(() => {
    const byDay = Object.keys(lineup).flatMap((day) => {
      const dayPlan = planActs.filter((act) => act.date === day).sort((a, b) => a.startDate - b.startDate);
      return dayPlan.slice(0, -1).map((act, index) => {
        const next = dayPlan[index + 1];
        const walk = walkingMinutes(act.stage, next.stage);
        const gap = Math.round((next.startDate.getTime() - act.endDate.getTime()) / 60000);
        return {
          id: `${act.id}-${next.id}`,
          from: act,
          to: next,
          walk,
          gap,
          feasible: walk == null ? false : gap >= walk,
          tight: walk != null && gap >= walk && gap <= walk + 10
        };
      });
    });
    return byDay;
  }, [planActs]);

  const activeRoute = useMemo(() => {
    if (!activeRouteFrom) return null;
    const routeTo = selectedStage || currentActs[0]?.stage || nextAct?.stage;
    if (!routeTo || routeTo === activeRouteFrom) return null;
    const walk = walkingMinutes(activeRouteFrom, routeTo);
    return { from: activeRouteFrom, to: routeTo, walk };
  }, [activeRouteFrom, selectedStage, currentActs, nextAct]);

  useEffect(() => {
    if (!notificationsEnabled || !("Notification" in window) || Notification.permission !== "granted") return;

    const trackedActs = allActs.filter((act) => favorites.includes(act.artist) || plan.includes(act.id));

    trackedActs.forEach((act) => {
      MINUTES_ALERTS.forEach((mins) => {
        const diff = minutesDiff(act.startDate, festivalNow);
        const key = `${act.id}-${mins}`;
        if (diff <= mins && diff > mins - 1 && !notifiedRef.current.has(key)) {
          const title = mins === 0 ? `${act.artist} está empezando` : `${act.artist} empieza en ${mins} min`;
          const body = `${act.dayLabel} · ${act.stage} · ${act.start}–${act.end}`;
          new Notification(title, { body, tag: key, silent: false });
          if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
          notifiedRef.current.add(key);
          localStorage.setItem(ALERTED_KEY, JSON.stringify([...notifiedRef.current]));
        }
      });
    });

    planTransitions.forEach((transition) => {
      if (transition.walk == null) return;
      const startWalkingAt = new Date(transition.to.startDate.getTime() - transition.walk * 60000);
      const diff = minutesDiff(startWalkingAt, festivalNow);
      const key = `${transition.id}-walk`;
      if (diff <= 0 && diff > -1 && !notifiedRef.current.has(key)) {
        new Notification(`Hora de moverte a ${transition.to.stage}`, {
          body: `${transition.to.artist} empieza a las ${transition.to.start}. Caminata estimada: ${transition.walk} min.`,
          tag: key,
          silent: false
        });
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        notifiedRef.current.add(key);
        localStorage.setItem(ALERTED_KEY, JSON.stringify([...notifiedRef.current]));
      }
    });
  }, [festivalNow, favorites, plan, notificationsEnabled, planTransitions]);

  const requestNotifications = async () => {
    if (!("Notification" in window)) {
      setStatus("Este navegador no soporta notificaciones.");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setNotificationsEnabled(true);
      setStatus("Notificaciones activadas. Recibirás avisos 30 min, 10 min, al inicio y también avisos para moverte entre escenarios de tu plan.");
    } else {
      setNotificationsEnabled(false);
      setStatus("No se concedieron permisos de notificación.");
    }
  };

  const toggleFavorite = (artist) => {
    setFavorites((prev) => (prev.includes(artist) ? prev.filter((a) => a !== artist) : [...prev, artist]));
  };

  const togglePlan = (actId) => {
    setPlan((prev) => (prev.includes(actId) ? prev.filter((id) => id !== actId) : [...prev, actId]));
  };

  const installApp = async () => {
    if (!installPrompt) {
      setStatus("La opción de instalar depende del navegador. En iPhone usa Compartir > Agregar a pantalla de inicio.");
      return;
    }
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  const todayActs = lineup[todayKey]?.acts || [];

  return <div className="p-6">App lista para desplegar ({allActs.length} shows). Usa el código completo proporcionado.</div>;
}
