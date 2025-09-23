import React, { useState } from "react";

type Medicacion = {
    nombre: string;
    dosisMg: number;
    horario: string;
    entregado?: boolean;
};

type Paciente = {
    id: number;
    nombre: string;
    edad: number;
    telefonoContacto: string;
    medicacion: Medicacion[];
};

interface TablaPacientesProps {
    pacientes: Paciente[];
    onEdit: (paciente: Paciente) => void;
    onDelete: (id: number) => void;
}

const TablaPacientes: React.FC<TablaPacientesProps> = ({ pacientes, onEdit, onDelete }) => {
    const [entregado,botonEntregado] = useState(false);

    return (
        <div>
            <table className="table table-sm table-primary table-striped table-bordered table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Nombre</th>
                        <th className="text-center">Edad</th>
                        <th className="text-center">Teléfono</th>
                        <th>Medicaciones</th>
                        <th className="text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {pacientes.map((paciente) => (
                        <tr key={paciente.id}>
                            <td><strong>{paciente.nombre}</strong></td>
                            <td className="text-center">{paciente.edad}</td>
                            <td className="text-center">{paciente.telefonoContacto}</td>
                            <td>
                                <ul className="mb-0 list-group">
                                    {paciente.medicacion.map((med, i) => (
                                        <ul key={i} className="list-group list-group-horizontal">
                                            <li className="list-group-item active">{med.nombre}</li>
                                            <li className="list-group-item">{med.dosisMg}mg</li>
                                            <li className="list-group-item">{med.horario} hs </li>
                                            <li className="list-group-item ">
                                                {med.entregado === true ?
                                                <button type="button" className="btn btn-success btn-sm" onClick={()=>{botonEntregado(!entregado)}}>Give</button>
                                                :
                                                <button type="button" className="btn btn-danger btn-sm" onClick={()=>{botonEntregado(!entregado)}}>Not Give</button>}
                                            </li>
                                        </ul>
                                    ))}
                                </ul>
                            </td>
                            <td className="text-center">
                                <button className="btn btn-warning btn-sm me-1" onClick={() => onEdit(paciente)}>Editar</button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(paciente.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TablaPacientes;
