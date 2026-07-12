'use client'

import { actions } from "@/src/actions"
import ToolDate from "./ToolDate"
import { useMemo, useState, useActionState, useEffect } from "react"
import { type FormStateCita, ActionState } from "@/src/validations/dashboard"
import FormNewCreate from "./FormNewCreate"

type DataTable<T> = {
    head: string[],
    body: T[],
}

type TableCardProps<T> = {
    dataTable: DataTable<T>,
    toolDate?: boolean,
    dateField?: keyof T;
    searchField: keyof T; // qué campo de T es el nombre a buscar
    action: (prevState: any, formData: FormData) => Promise<any>;
}

const INITIAL_STATE: ActionState = {
    success: false,
    message: undefined,
    data: undefined,
    zodErrors: null,
}

export default function TableCard<T extends { id: number | string }>({ toolDate, dataTable, dateField, searchField, action }: TableCardProps<T>) {
    const [search, setSearch] = useState("");
    const [day, setDay] = useState("");
    const [month, setMonth] = useState("");
    const [year, setYear] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    // const [newState, newAction] = useActionState(actions.dashboard.newAppointmentAction, INITIAL_STATE)


    // useEffect(() => {
    //     if (newState.success) {
    //         setIsModalOpen(false);
    //     }
    // }, [newState.success]);

    const filteredBody = useMemo(() => {
        return dataTable.body.filter((registro) => {
            const matchesSearch = search.trim() === "" ||
                String(registro[searchField]).toLowerCase().includes(search.toLowerCase());

            let matchesDate = true;
            if (dateField) {
                const fechaRegistro = String(registro[dateField]); // "14/07/2026"
                const [regDay, regMonth, regYear] = fechaRegistro.split("/");

                if (day.trim() !== "" && day.padStart(2, "0") !== regDay) matchesDate = false;
                if (month.trim() !== "" && month.padStart(2, "0") !== regMonth) matchesDate = false;
                if (year.trim() !== "" && year !== regYear) matchesDate = false;
            }

            return matchesSearch && matchesDate
        });
    }, [dataTable.body, search, day, month, year, dateField, searchField]);
    return (
        <div className="card">
            <div className="flex flex-wrap items-center justify-between mb-4 gap-3.5">
                <div className="flex gap-2 items-center ml-2.5">
                    <div className="search-slim">
                        <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" /><path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                        <input value={search} onChange={(e) => setSearch(e.target.value)} id="clientSearch" placeholder="Buscar nombre…" />
                    </div>
                    {toolDate &&
                        <ToolDate
                            day={day}
                            month={month}
                            year={year}
                            onDayChange={setDay}
                            onMonthChange={setMonth}
                            onYearChange={setYear}
                        />}
                </div>

                <button onClick={() => setIsModalOpen(true)} className="cursor-pointer btn-pill" id="newApptBtn">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
                    Crear nueva cita
                </button>
            </div>
            <div className="table-wrap relative">
                <table className="simple-table">
                    <thead>
                        <tr>
                            {dataTable.head.map((campo, index) => (
                                <th key={index}>{campo}</th>
                            ))}
                            <th></th>
                        </tr>
                    </thead>
                    <tbody id="agendaTbody">
                        {filteredBody.map((registro) => {
                            const { id, ...resto } = registro;
                            return (
                                <tr key={id}>
                                    {Object.values(resto).map((valor, i) => (
                                        <td className="text-green-400" key={i}>{String(valor)}</td>
                                    ))}
                                    <td>
                                        <div className="pill-row-actions">
                                            <button className="cursor-pointer pill-btn pill-edit">Editar</button>
                                            <button className="cursor-pointer pill-btn pill-danger">Eliminar</button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {isModalOpen && (<>
                    <FormNewCreate campos={dataTable.head} onClose={() => setIsModalOpen(false)} initialState={INITIAL_STATE} action={action} />
                </>
                )}
            </div>
        </div>
    )
}