import HeroCard from "../ui/HeroCard"
import RevenueChart from "../ui/RevenueChart"
import TableCard from "../ui/TableCard"
import { actions } from "@/src/actions"


export default function Ventas() {
  const statsVentas = [
    { label: "Ganancia total", number: "$80,440" },
    { label: "Ventas realizadas", number: "16" },
  ]

  const dataVentas = {
    head: ["cliente", "monto", "concepto", "fecha"],
    body: [
      { id: 1, name: "Ivan", payment: "$500 M.N", concept: "Pago realizado por fisioterapia", date: "17/06/2026" },
      { id: 2, name: "Yahir", payment: "$500 M.N", concept: "Pago realizado por venta de 4 rodilleras", date: "26/06/2026" },
      { id: 3, name: "Yahir", payment: "$500 M.N", concept: "Pago realizado por fisioterapia", date: "26/06/2026" },
      { id: 4, name: "Sara", payment: "$600 M.N", concept: "Pago realizado por fisioterapia", date: "17/03/2026" },
      { id: 5, name: "Fernanda", payment: "$450 M.N", concept: "Pago realizado por consulta general", date: "02/07/2026" },
      { id: 6, name: "Roberto", payment: "$550 M.N", concept: "Pago realizado por revisión de hombro", date: "09/07/2026" },
      { id: 7, name: "Alejandra", payment: "$600 M.N", concept: "Pago realizado por terapia de rehabilitación", date: "14/07/2026" },
      { id: 8, name: "David", payment: "$450 M.N", concept: "Pago realizado por revisión de muñeca", date: "20/07/2026" },
      { id: 9, name: "Karla", payment: "$400 M.N", concept: "Pago realizado por consulta de seguimiento", date: "05/08/2026" },
      { id: 10, name: "Manuel", payment: "$650 M.N", concept: "Pago realizado por revisión de cadera", date: "11/08/2026" },
      { id: 11, name: "Paola", payment: "$700 M.N", concept: "Pago realizado por terapia post-operatoria", date: "18/08/2026" },
      { id: 12, name: "Sergio", payment: "$500 M.N", concept: "Pago realizado por venta de 2 rodilleras", date: "23/08/2026" },
      { id: 13, name: "Daniela", payment: "$400 M.N", concept: "Pago realizado por consulta general", date: "01/09/2026" },
      { id: 14, name: "Jorge", payment: "$500 M.N", concept: "Pago realizado por fisioterapia", date: "07/09/2026" },
      { id: 15, name: "Valeria", payment: "$600 M.N", concept: "Pago realizado por terapia de rehabilitación", date: "12/09/2026" },
      { id: 16, name: "Andrés", payment: "$450 M.N", concept: "Pago realizado por revisión de tobillo", date: "19/09/2026" },
      { id: 17, name: "Mariana", payment: "$500 M.N", concept: "Pago realizado por venta de 3 rodilleras", date: "25/09/2026" },
    ]
  }

  const dataVentasMes = [10,10,10,20,30,40,50,10,23,32,32,32]

  return (
    <section className="section active" id="ventas">
      <HeroCard title={"Oberserva tus ventas"} subtitle={"Registra las ventas de tu negocio para tener un control"} stats={statsVentas} />

      <div className="card mb-5" >
        <div className="card-head">
          <div className="card-title"><span className="eyebrow">Enero – Diciembre 2026</span>Ingresos mensuales</div>
          {/* <div className="pill pill-green">+18.4%</div> */}
        </div>
        <RevenueChart data={dataVentasMes}/>
        <div className="axis-x">
          <span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span><span>Jul</span><span>Ago</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dic</span>
        </div>
      </div>

      <TableCard dataTable={dataVentas} toolDate={true} searchField={"name"} dateField={"date"} action={actions.dashboard.newSaleAction}/>
    </section>
  )
}