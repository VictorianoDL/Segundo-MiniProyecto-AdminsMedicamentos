import React, { useEffect, useState } from "react";
import './App.css'
import SidebarUrgencias from "./Components/SidebarUrgencias";
import TablaPacientes from "./Components/TablaPacientes";
import TablaMedicamentos from "./Components/TablaMedicamentos";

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

type Medicamento = {
    id: number;
    nombre: string;
    stock: number;
};

const App: React.FC = () => {
    const [vista, setVista] = useState<"pacientes" | "medicamentos">("pacientes");
    const [pacientes, setPacientes] = useState<Paciente[]>([]);
    const [medicamentos, setMedicamentos] = useState<Medicamento[]>([]);
    const [horaActual, setHoraActual] = useState<string>("");

    useEffect(() => {
        fetch("https://66bfd58442533c4031472b3c.mockapi.io/api/Pacientes")
            .then((res) => res.json())
            .then((data) => setPacientes(data));

        fetch("https://66bfd58442533c4031472b3c.mockapi.io/api/Medicamentos")
            .then((res) => res.json())
            .then((data) => setMedicamentos(data));

        const interval = setInterval(() => {
            const now = new Date();
            setHoraActual(
                now.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })
            );
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    // const todasMedicaciones = pacientes.flatMap((p) => p.medicacion);

    const postData = async ()=>{
        const nuevoPaciente = {
            nombre:"Julian",
            edad:80,
            telefonoContacto:"+54 11 4567-1234", 
            medicacion: [
                {
                    "nombre": "Ibuprofeno",
                    "dosisMg": 400,
                    "horario": "14:00",
                    "entregado": true
                }
            ]}
        try{
            const response = await fetch("https://66bfd58442533c4031472b3c.mockapi.io/api/Pacientes", {
                method: 'POST',
                headers:{'Content-type': 'application/json'},
                body:JSON.stringify(nuevoPaciente)
            });

        }catch(error){
            console.log(error);
        }
    }

    return (
        <>
            <header>
                <h1>Geriatrico PlaceNameHere</h1>
            </header>
            <main>
                <div id="indice-de-listas">
                    <button
                        className={`btn ${vista === "pacientes" ? "btn-primary" : "btn-outline-primary"
                            }`}
                        onClick={() => setVista("pacientes")}
                    >
                        LP
                    </button>
                    <button
                        className={`btn ${vista === "medicamentos" ? "btn-success" : "btn-outline-success"
                            }`}
                        onClick={() => setVista("medicamentos")}
                    >
                        LM
                    </button>
                </div>
                <div id="divLista">         
                    {vista === "pacientes" ? (
                        <>
                            <button onClick={()=>postData()}>Nuevo</button>
                            <h2 className="mb-3 text-primary">Lista de Pacientes</h2>
                            <TablaPacientes pacientes={pacientes} />
                        </>
                    ) : (
                        <>
                            <h2 className="mb-3 text-success">Lista de Medicamentos</h2>
                            <TablaMedicamentos medicamentos={medicamentos} />
                        </>   
                    )}
                </div>
                <div id="tasks-urgentes">
                    {/* Sidebar */}
                    {/* <SidebarUrgencias
                    medicamentos={medicamentos}
                    pacientesMedicaciones={todasMedicaciones}
                    horaActual={horaActual}
                /> */}
                </div>
            </main>
        </>
    );
};

export default App;
