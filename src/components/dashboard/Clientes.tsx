import HeroCard from "../ui/HeroCard"
import TableCard from "../ui/TableCard"
import { actions } from "@/src/actions"


export default function Clientes() {
  const statsClientes = [{ label: "Total de clientes", number: "248" }]

  const dataCliente = {
    head: ["cliente", "numero", "email"],
    body: [
      { id: 1, name: "Ivan", telephone: "646-142-63-84", email: "ivan@gmail.com" },
      { id: 2, name: "Yahir", telephone: "646-433-12-32", email: "y4ko@gmail.com" },
      { id: 3, name: "Fernanda", telephone: "646-221-45-67", email: "fer.lopez@gmail.com" },
      { id: 4, name: "Roberto", telephone: "646-334-78-90", email: "roberto.mtz@gmail.com" },
      { id: 5, name: "Alejandra", telephone: "646-118-29-53", email: "alejandra.cruz@gmail.com" },
      { id: 6, name: "David", telephone: "646-556-34-21", email: "davidav@gmail.com" },
      { id: 7, name: "Karla", telephone: "646-772-90-14", email: "karla.reyes@gmail.com" },
      { id: 8, name: "Manuel", telephone: "646-389-56-78", email: "manuelg@gmail.com" },
      { id: 9, name: "Paola", telephone: "646-901-23-45", email: "paola.vega@gmail.com" },
      { id: 10, name: "Sergio", telephone: "646-467-81-29", email: "sergio.ramos@gmail.com" },
      { id: 11, name: "Daniela", telephone: "646-234-56-78", email: "dani.torres@gmail.com" },
      { id: 12, name: "Jorge", telephone: "646-891-34-67", email: "jorgeh@gmail.com" },
      { id: 13, name: "Valeria", telephone: "646-345-67-89", email: "valeria.soto@gmail.com" },
      { id: 14, name: "Andrés", telephone: "646-678-90-12", email: "andres.p@gmail.com" },
      { id: 15, name: "Mariana", telephone: "646-123-45-67", email: "mariana.ortiz@gmail.com" },
      { id: 16, name: "Ricardo", telephone: "646-456-78-90", email: "ricardo.flores@gmail.com" },
      { id: 17, name: "Gabriela", telephone: "646-789-01-23", email: "gaby.mendez@gmail.com" },
      { id: 18, name: "Luis", telephone: "646-012-34-56", email: "luis.contreras@gmail.com" },
      { id: 19, name: "Sofía", telephone: "646-345-89-01", email: "sofia.aguilar@gmail.com" },
      { id: 20, name: "Emilio", telephone: "646-567-12-34", email: "emiliojr@gmail.com" },
      { id: 21, name: "Camila", telephone: "646-890-45-67", email: "camila.rios@gmail.com" },
      { id: 22, name: "Diego", telephone: "646-234-90-12", email: "diego.navarro@gmail.com" },
      { id: 23, name: "Renata", telephone: "646-678-23-45", email: "renata.leon@gmail.com" },
      { id: 24, name: "Óscar", telephone: "646-901-56-78", email: "oscar.dominguez@gmail.com" },
      { id: 25, name: "Ximena", telephone: "646-345-01-23", email: "ximena.castro@gmail.com" },
      { id: 26, name: "Iván", telephone: "646-567-34-56", email: "ivan.ruiz@gmail.com" },
      { id: 27, name: "Regina", telephone: "646-789-67-89", email: "regina.paz@gmail.com" },
      { id: 28, name: "Tomás", telephone: "646-012-90-12", email: "tomas.beltran@gmail.com" },
      { id: 29, name: "Lucía", telephone: "646-345-23-45", email: "lucia.moreno@gmail.com" },
      { id: 30, name: "Adrián", telephone: "646-678-56-78", email: "adrian.silva@gmail.com" },
    ]
  }

  return (
    // <!-- ===================== CLIENTES ===================== -->
    <section className="section active" id="clientes">

      <HeroCard title={"Obten informacion de tus clientes :0"} subtitle={"Envíales un mensaje para recordarles su cita"} stats={statsClientes} />


      <TableCard dataTable={dataCliente} searchField={"name"} action={actions.dashboard.newClientAction} />
    </section>
  )
}