import HeroCard from "../ui/HeroCard";
import TableCard from "../ui/TableCard";
import { actions } from "@/src/actions";

export default function Agenda() {
  const statsAgenda = [
    { label: "Citas hoy", number: "7" },
    { label: "Siguiente cita", number: "8:45 am" },
  ]

  const dataAgenda = {
    head: ["cliente", "descripcion", "hora", "fecha", "costo"],
    body: [
      {
        id: 1,
        name: "Ivan",
        description: "Cita para checar la rodilla",
        hour: "11:15 am",
        date: "14/07/2026",
        price: "$500 M.N",
      },
      {
        id: 2,
        name: "Yahir",
        description: "Cita para checar la espalda",
        hour: "1:15 am",
        date: "04/08/2026",
        price: "$500 M.N",
      },
      {
        id: 3,
        name: "Fernanda",
        description: "Consulta general",
        hour: "9:30 am",
        date: "20/07/2026",
        price: "$400 M.N",
      },
      {
        id: 4,
        name: "Roberto",
        description: "Cita para revisión de hombro",
        hour: "3:00 pm",
        date: "22/07/2026",
        price: "$550 M.N",
      },
      {
        id: 5,
        name: "Alejandra",
        description: "Terapia de rehabilitación",
        hour: "10:45 am",
        date: "25/07/2026",
        price: "$600 M.N",
      },
      {
        id: 6,
        name: "David",
        description: "Cita para checar la muñeca",
        hour: "12:15 pm",
        date: "28/07/2026",
        price: "$450 M.N",
      },
      {
        id: 7,
        name: "Karla",
        description: "Consulta de seguimiento",
        hour: "4:30 pm",
        date: "01/08/2026",
        price: "$400 M.N",
      },
      {
        id: 8,
        name: "Manuel",
        description: "Cita para revisión de cadera",
        hour: "8:00 am",
        date: "05/08/2026",
        price: "$650 M.N",
      },
      {
        id: 9,
        name: "Paola",
        description: "Terapia física post-operatoria",
        hour: "2:15 pm",
        date: "10/08/2026",
        price: "$700 M.N",
      },
      {
        id: 10,
        name: "Sergio",
        description: "Cita para checar el tobillo",
        hour: "5:45 pm",
        date: "12/08/2026",
        price: "$500 M.N",
      },
      {
        id: 11,
        name: "Ivan",
        description: "Cita para checar la rodilla",
        hour: "11:15 am",
        date: "14/07/2026",
        price: "$500 M.N",
      },
      {
        id: 12,
        name: "Yahir",
        description: "Cita para checar la espalda",
        hour: "1:15 am",
        date: "04/08/2026",
        price: "$500 M.N",
      },
      {
        id: 13,
        name: "Fernanda",
        description: "Consulta general",
        hour: "9:30 am",
        date: "20/07/2026",
        price: "$400 M.N",
      },
      {
        id: 14,
        name: "Roberto",
        description: "Cita para revisión de hombro",
        hour: "3:00 pm",
        date: "22/07/2026",
        price: "$550 M.N",
      },
      {
        id: 15,
        name: "Alejandra",
        description: "Terapia de rehabilitación",
        hour: "10:45 am",
        date: "25/07/2026",
        price: "$600 M.N",
      },
      {
        id: 16,
        name: "David",
        description: "Cita para checar la muñeca",
        hour: "12:15 pm",
        date: "28/07/2026",
        price: "$450 M.N",
      },
      {
        id: 17,
        name: "Karla",
        description: "Consulta de seguimiento",
        hour: "4:30 pm",
        date: "01/08/2026",
        price: "$400 M.N",
      },
      {
        id: 18,
        name: "Manuel",
        description: "Cita para revisión de cadera",
        hour: "8:00 am",
        date: "05/08/2026",
        price: "$650 M.N",
      },
      {
        id: 19,
        name: "Paola",
        description: "Terapia física post-operatoria",
        hour: "2:15 pm",
        date: "10/08/2026",
        price: "$700 M.N",
      },
      {
        id: 20,
        name: "Sergio",
        description: "Cita para checar el tobillo",
        hour: "5:45 pm",
        date: "12/08/2026",
        price: "$500 M.N",
      },
    ]
  }
  return (
    <>
      {/* <!-- ===================== AGENDA ===================== --> */}
      <section className="section active" id="agenda">
        <HeroCard title={"Bienvenido a tu agenda, Edgardo :)"} subtitle={"Esto es lo que hay preparado para hoy"}
          stats={statsAgenda} />

        <TableCard toolDate={true} dataTable={dataAgenda} searchField={"name"} dateField={"date"} action={actions.dashboard.newAppointmentAction}/>
      </section>
    </>
  );
}