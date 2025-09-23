import React, { useState, useEffect } from "react";

type Medicacion = {
    nombre: string;
    dosisMg: number;
    horario: string;
    entregado?: boolean;
};

type Paciente = {
    id?: number;
    nombre: string;
    edad: number;
    telefonoContacto: string;
    medicacion: Medicacion[];
};

interface PatientFormProps {
    onSubmit: (paciente: Omit<Paciente, 'id'>) => void;
    onCancel: () => void;
    initialData?: Paciente;
}

const PatientForm: React.FC<PatientFormProps> = ({ onSubmit, onCancel, initialData }) => {
    const [nombre, setNombre] = useState(initialData?.nombre || "");
    const [edad, setEdad] = useState(initialData?.edad || 0);
    const [telefonoContacto, setTelefonoContacto] = useState(initialData?.telefonoContacto || "");
    const [medicacion, setMedicacion] = useState<Medicacion[]>(initialData?.medicacion || []);

    const handleAddMedicacion = () => {
        setMedicacion([...medicacion, { nombre: "", dosisMg: 0, horario: "", entregado: false }]);
    };

    const handleRemoveMedicacion = (index: number) => {
        setMedicacion(medicacion.filter((_, i) => i !== index));
    };

    const handleMedicacionChange = (index: number, field: keyof Medicacion, value: any) => {
        const newMedicacion = [...medicacion];
        newMedicacion[index] = { ...newMedicacion[index], [field]: value };
        setMedicacion(newMedicacion);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ nombre, edad, telefonoContacto, medicacion });
    };

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                    type="text"
                    className="form-control"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Edad</label>
                <input
                    type="number"
                    className="form-control"
                    value={edad}
                    onChange={(e) => setEdad(Number(e.target.value))}
                    required
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Teléfono de Contacto</label>
                <input
                    type="text"
                    className="form-control"
                    value={telefonoContacto}
                    onChange={(e) => setTelefonoContacto(e.target.value)}
                    required
                />
            </div>
            <div className="mb-3">
                <label className="form-label">Medicaciones</label>
                {medicacion.map((med, index) => (
                    <div key={index} className="border p-2 mb-2">
                        <div className="row">
                            <div className="col">
                                <input
                                    type="text"
                                    placeholder="Nombre"
                                    className="form-control mb-1"
                                    value={med.nombre}
                                    onChange={(e) => handleMedicacionChange(index, 'nombre', e.target.value)}
                                />
                            </div>
                            <div className="col">
                                <input
                                    type="number"
                                    placeholder="Dosis (mg)"
                                    className="form-control mb-1"
                                    value={med.dosisMg}
                                    onChange={(e) => handleMedicacionChange(index, 'dosisMg', Number(e.target.value))}
                                />
                            </div>
                            <div className="col">
                                <input
                                    type="text"
                                    placeholder="Horario"
                                    className="form-control mb-1"
                                    value={med.horario}
                                    onChange={(e) => handleMedicacionChange(index, 'horario', e.target.value)}
                                />
                            </div>
                            <div className="col-auto">
                                <button type="button" className="btn btn-danger" onClick={() => handleRemoveMedicacion(index)}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                ))}
                <button type="button" className="btn btn-secondary" onClick={handleAddMedicacion}>Agregar Medicación</button>
            </div>
            <button type="submit" className="btn btn-primary me-2">Guardar</button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
        </form>
    );
};

export default PatientForm;