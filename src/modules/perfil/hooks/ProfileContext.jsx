import React, { createContext, useState } from "react";
import { PERFIL_INICIAL } from "../model/profileMock";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState(PERFIL_INICIAL);

  const updateUser = (newData) => {
    setUserData((prev) => ({ ...prev, ...newData }));
  };

  // NUEVO: guardar los datos del registro (incluido el rol)
  const guardarRegistro = (datosRegistro) => {
    setUserData((prev) => ({
      ...prev,
      rol: datosRegistro.rol,
      registro: { ...datosRegistro },
      // También rellenamos el perfil con lo que se pueda
      nombre:
        datosRegistro.rol === "fundacion"
          ? datosRegistro.nombreFundacion
          : datosRegistro.nombre,
      correo: datosRegistro.email,
      telefono: datosRegistro.telefono || prev.telefono,
      documento: datosRegistro.documento || prev.documento,
      tipoDocumento:
        datosRegistro.tipoDocumento || prev.tipoDocumento,
      ciudad:
        datosRegistro.ciudadDireccion || prev.ciudad,
    }));
  };

  return (
    <UserContext.Provider
      value={{ userData, updateUser, guardarRegistro }}
    >
      {children}
    </UserContext.Provider>
  );
};
