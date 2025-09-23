import React from "react";

type Medicacion = {
  nombre: string;
  miligramos: number;
  horario: string;
  entregado?: boolean;
};

type Medicamento = {
  id: number;
  nombre: string;
  stock: number;
};

interface SidebarUrgenciasProps {
  medicamentos: Medicamento[];
  pacientesMedicaciones: Medicacion[];
  horaActual: string;
}

const SidebarUrgencias: React.FC<SidebarUrgenciasProps> = ({
  medicamentos,
  pacientesMedicaciones,
  horaActual,
}) => {
  const stockBajo = medicamentos.filter((med) => med.stock < 5);

  const noEntregados = pacientesMedicaciones.filter(
    (m) => m.entregado === false
  );

  const proximos = pacientesMedicaciones.filter((m) => {
    if (!horaActual) return false;
    const [h, min] = m.horario.split(":").map(Number);
    const [ah, amin] = horaActual.split(":").map(Number);
    const dif = h * 60 + min - (ah * 60 + amin);
    return dif >= 0 && dif <= 30;
  });

  return (
    <div
      className="bg-light border-end p-3"
      style={{ width: "280px", minHeight: "100vh", position: "fixed" }}
    >
      <h5 className="text-danger">⚠️ Tareas Urgentes</h5>

      {/* Stock bajo */}
      <div className="mb-3">
        <h6 className="text-warning">Stock bajo</h6>
        {stockBajo.length > 0 ? (
          <ul>
            {stockBajo.map((med) => (
              <li key={med.id}>
                {med.nombre} ({med.stock} unidades)
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Todo en orden ✅</p>
        )}
      </div>

      {/* No entregados */}
      <div className="mb-3">
        <h6 className="text-danger">No entregados</h6>
        {noEntregados.length > 0 ? (
          <ul>
            {noEntregados.map((m, i) => (
              <li key={i}>
                {m.nombre} ({m.horario})
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Todos entregados ✅</p>
        )}
      </div>

      {/* Próximos */}
      <div>
        <h6 className="text-info">Próximos (30 min)</h6>
        {proximos.length > 0 ? (
          <ul>
            {proximos.map((m, i) => (
              <li key={i}>
                {m.nombre} ({m.horario})
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Nada pendiente 🚀</p>
        )}
      </div>
    </div>
  );
};

export default SidebarUrgencias;
