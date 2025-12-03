import { useState } from "react";
import MapaRutas from "./MapaRutas";

// 🎯 Estados visuales con colores
const ICONS = {
  pendiente: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
  en_camino: "http://maps.google.com/mapfiles/ms/icons/yellow-dot.png",
  entregado: "http://maps.google.com/mapfiles/ms/icons/green-dot.png",
  fallido: "http://maps.google.com/mapfiles/ms/icons/purple-dot.png",
};

export default function RepartidorMapa() {
  // Ejemplo inicial de puntos (puedes reemplazar con datos reales del backend)
  const [puntos, setPuntos] = useState([
    { numero: 1, latitud: 21.8853, longitud: -102.2916, estado: "en_camino" },
    { numero: 2, latitud: 21.8900, longitud: -102.2950, estado: "pendiente" },
    { numero: 3, latitud: 21.8920, longitud: -102.3000, estado: "pendiente" },
  ]);

  // 🔄 Avanzar al siguiente punto automáticamente
  function avanzarAlSiguiente() {
    setPuntos((prev) => {
      const copy = [...prev];
      const currentIndex = copy.findIndex((p) => p.estado === "en_camino");

      if (currentIndex >= 0) {
        // El actual pasa a entregado (verde)
        copy[currentIndex].estado = "entregado";

        // El siguiente pasa a en_camino (amarillo)
        if (copy[currentIndex + 1]) {
          copy[currentIndex + 1].estado = "en_camino";
        }
      }

      return copy;
    });
  }

  // 🔴 Marcar como fallido y avanzar
  function marcarFallido() {
    setPuntos((prev) => {
      const copy = [...prev];
      const currentIndex = copy.findIndex((p) => p.estado === "en_camino");

      if (currentIndex >= 0) {
        copy[currentIndex].estado = "fallido";
        if (copy[currentIndex + 1]) {
          copy[currentIndex + 1].estado = "en_camino";
        }
      }

      return copy;
    });
  }

  // 🟢/🔴 Marcar estado manual (sin avanzar)
  function marcarEstado(nuevoEstado) {
    setPuntos((prev) => {
      const copy = [...prev];
      const idx = copy.findIndex((p) => p.estado === "en_camino");
      if (idx >= 0) copy[idx].estado = nuevoEstado;
      return copy;
    });
  }

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold">Mapa del Repartidor</h2>

      {/* Botones de acción */}
      <div className="flex gap-4 flex-wrap">
        <button
          onClick={avanzarAlSiguiente}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Marcar como Entregado y Avanzar
        </button>

        <button
          onClick={marcarFallido}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Marcar como Fallido y Avanzar
        </button>

        {/* ✅ Botones manuales */}
        <button
          onClick={() => marcarEstado("entregado")}
          className="bg-green-700 text-white px-4 py-2 rounded"
        >
          ✔️ Entregado
        </button>

        <button
          onClick={() => marcarEstado("fallido")}
          className="bg-red-700 text-white px-4 py-2 rounded"
        >
          ❌ Fallido
        </button>
      </div>

      {/* Mapa con puntos */}
      <MapaRutas puntos={puntos} />
    </div>
  );
}