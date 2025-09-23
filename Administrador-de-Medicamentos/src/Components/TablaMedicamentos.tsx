import React from "react";

type Medicamento = {
    id: number;
    nombre: string;
    stock: number;
};

interface TablaMedicamentosProps {
    medicamentos: Medicamento[];
}

const TablaMedicamentos: React.FC<TablaMedicamentosProps> = ({
    medicamentos,
}) => {
    return (
        <div>
            <table className="table table-primary table-striped table-bordered table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Nombre</th>
                        <th>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {medicamentos.map((med) => (
                        <tr
                            key={med.id}
                            className={med.stock < 5 ? "table-danger" : ""}
                        >
                            <td>{med.nombre}</td>
                            <td>{med.stock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TablaMedicamentos;
