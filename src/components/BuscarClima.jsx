import { useEffect, useState } from "react";
import "./BuscarClima.css";
export const BuscarClima = () => {
  const [datos, setDatos] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "8854c71ccc0c7cfbe348355e73ca142c";
  const difKelvin = 273.15;

  const fetchClima = async (ciudad) => {
    setLoading(true);
    setError(null);
    setDatos(null);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}`
      );
      if (!response.ok) {
        throw new Error("Ciudad no encontrada");
      }
      const data = await response.json();
      setDatos(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const onChangeInput = (e) => {
    setInputValue(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim().length < 1) return;
    fetchClima(inputValue);
  };

  return (
    <div className="container">
      <div className="sub-container">
        {loading && (
          <>
            <div className="loader"></div>
            <p>Cargando...</p>
          </>
        )}

        {error && <p className="error-message">{error}</p>}

        {datos && datos.name && !loading && (
          <div className="container-info">
            <img
              src={`https://openweathermap.org/img/wn/${datos.weather[0].icon}@2x.png`}
              alt="icono del clima"
            />
            <h2>{Math.floor(datos.main.temp - difKelvin)}°C</h2>
            <h3>{datos.name}</h3>
            <p>{datos.weather[0].description}</p>
          </div>
        )}
        <form onSubmit={onSubmit}>
          <input
            type="text"
            onChange={onChangeInput}
            value={inputValue}
            placeholder="Ingresa una ciudad"
          />
          <button type="submit">Buscar</button>
        </form>
      </div>
    </div>
  );
};
