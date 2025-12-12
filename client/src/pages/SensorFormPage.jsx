// client/src/pages/SensorFormPage.jsx
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { createSensor, getSensor, updateSensor } from "../api/sensor.api";

export function SensorFormPage() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    async function loadSensor() {
      if (params.id) {
        try {
          const res = await getSensor(params.id);
          const data = res.data;
          setValue("nombre", data.nombre);
          setValue("tipo", data.tipo);
          setValue("valor_lectura", data.valor_lectura);
        } catch (error) {
          console.error("Error al cargar sensor:", error);
          alert("No se pudo cargar el sensor.");
        }
      }
    }
    loadSensor();
  }, [params.id, setValue]);

  const onSubmit = handleSubmit(async (data) => {
    data.valor_lectura = parseFloat(data.valor_lectura);
    try {
      if (params.id) {
        await updateSensor(params.id, data);
        alert("Sensor actualizado correctamente.");
      } else {
        await createSensor(data);
        alert("Sensor creado correctamente.");
      }
      navigate("/sensor");
    } catch (error) {
      console.error("Error al guardar sensor:", error);
      alert("Ocurrió un error al guardar el sensor.");
    }
  });

  return (
    <>
      <div className="page-header">
        <div className="page-title-block">
          <h1>{params.id ? "Editar sensor" : "Nuevo sensor"}</h1>
          <p>
            Completa la información del sensor. La fecha se registrará
            automáticamente en el servidor.
          </p>
        </div>
      </div>

      <div className="card">
        <form className="form" onSubmit={onSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Sensor de temperatura"
                {...register("nombre", { required: true })}
              />
              {errors.nombre && (
                <span className="form-error">
                  El nombre es obligatorio.
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Tipo</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Temperatura, Presión, etc."
                {...register("tipo", { required: true })}
              />
              {errors.tipo && (
                <span className="form-error">
                  El tipo es obligatorio.
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Valor de lectura</label>
            <input
              type="number"
              step="any"
              className="form-input"
              placeholder="Ej. 23.7"
              {...register("valor_lectura", { required: true })}
            />
            {errors.valor_lectura && (
              <span className="form-error">
                El valor de lectura es obligatorio.
              </span>
            )}
          </div>

          <div className="page-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/sensor")}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {params.id ? "Guardar cambios" : "Crear sensor"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
