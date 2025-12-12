// client/src/pages/SensorPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllSensors, deleteSensor } from "../api/sensor.api";

export function SensorPage() {
  const [sensores, setSensores] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadSensores = async () => {
    try {
      setLoading(true);
      const res = await getAllSensors();
      setSensores(res.data);
    } catch (error) {
      console.error("Error al cargar sensores:", error);
      alert("Ocurrió un error al cargar los sensores.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSensores();
  }, []);

  const handleDelete = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este sensor?"
    );
    if (!confirmar) return;

    try {
      await deleteSensor(id);
      await loadSensores();
    } catch (error) {
      console.error("Error al eliminar sensor:", error);
      alert("Ocurrió un error al eliminar el sensor.");
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="page-title-block">
          <h1>Sensores registrados</h1>
          <p>
            Administra los sensores disponibles: crea, actualiza o elimina
            registros.
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/sensor-create")}
        >
          <span>＋</span>
          <span>Nuevo sensor</span>
        </button>
      </div>

      <div className="card">
        <div className="chip">
          <span>📡</span>
          <span>{sensores.length} sensores en el sistema</span>
        </div>

        {loading ? (
          <p className="empty-state" style={{ marginTop: "1rem" }}>
            Cargando sensores...
          </p>
        ) : sensores.length === 0 ? (
          <p className="empty-state" style={{ marginTop: "1rem" }}>
            No hay sensores registrados. Haz clic en{" "}
            <strong>“Nuevo sensor”</strong> para crear el primero.
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Tipo</th>
                  <th>Valor lectura</th>
                  <th>Fecha</th>
                  <th style={{ textAlign: "right" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {sensores.map((sensor) => (
                  <tr key={sensor.id}>
                    <td>{sensor.id}</td>
                    <td>
                      <span className="badge">{sensor.nombre}</span>
                    </td>
                    <td>{sensor.tipo}</td>
                    <td>{sensor.valor_lectura}</td>
                    <td>
                      {sensor.fecha
                        ? new Date(sensor.fecha).toLocaleString()
                        : "—"}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => navigate(`/sensor/${sensor.id}`)}
                        style={{ marginRight: "0.35rem" }}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(sensor.id)}
                      >
                        🗑 Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
