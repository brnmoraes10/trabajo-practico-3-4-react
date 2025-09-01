import React from 'react';
import { useForm } from 'react-hook-form';
import './CrearTarea.css';

function CrearTarea() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert(`Tarea "${data.titulo}" creada.`);
  };

return (
    <div className="form-container">
      <h2>Crear Tarea</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          {...register('titulo', { required: true })}
          placeholder="Título de la tarea"
        />
        {errors.titulo && <p className="error">Este campo es obligatorio.</p>}
        <button type="submit">Crear</button>
      </form>
    </div>
  );
}

export default CrearTarea;
