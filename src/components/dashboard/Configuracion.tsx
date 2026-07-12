export default function Configuracion() {
  return (
    // <!-- ===================== CONFIGURACIÓN ===================== -->
    <section className="section active" id="config">
      <div className="view-header">
        <div>
          <div className="view-title">Configuración</div>
          <div className="view-sub">Ajusta los datos y preferencias de tu negocio</div>
        </div>
      </div>

      <div className="config-grid">
        <div className="card">
          <div className="card-head"><div className="card-title"><span className="eyebrow">Perfil</span>Datos del negocio</div></div>
          <div className="field"><label>Nombre del negocio</label><input type="text" /></div>
          <div className="two-col">
            <div className="field"><label>Subdominio AgendaGo</label><input type="text" /></div>
            <div className="field"><label>Teléfono</label><input type="text" /></div>
          </div>
          <div className="field"><label>Dirección</label><input type="text" /></div>
          <div className="field"><label>Categoría</label>
            <select>
              <option>Belleza y estética</option>
              <option>Salud y bienestar</option>
              <option>Consultoría</option>
              <option>Otro</option>
            </select>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div className="card-title"><span className="eyebrow">Marca</span>Apariencia</div></div>
          <div className="field"><label>Color de acento</label>
            <div className="swatches">
              <div className="swatch active" ></div>
              <div className="swatch" ></div>
              <div className="swatch" ></div>
              <div className="swatch" ></div>
            </div>
          </div>
          <div className="toggle-row">
            <div className="toggle-copy"><div className="t1">Modo oscuro</div><div className="t2">Aplica el tema oscuro en el panel</div></div>
            <label className="switch"><input type="checkbox" /><span className="track"></span></label>
          </div>
          <div className="toggle-row">
            <div className="toggle-copy"><div className="t1">Logotipo en confirmaciones</div><div className="t2">Muestra tu logo en correos a clientes</div></div>
            <label className="switch"><input type="checkbox" /><span className="track"></span></label>
          </div>
        </div>

        <div className="card full">
          <div className="card-head"><div className="card-title"><span className="eyebrow">Disponibilidad</span>Horario de atención</div></div>
          <div id="hoursList"></div>
        </div>

        <div className="card full">
          <div className="card-head"><div className="card-title"><span className="eyebrow">Alertas</span>Notificaciones</div></div>
          <div className="toggle-row">
            <div className="toggle-copy"><div className="t1">Recordatorio de cita al cliente</div><div className="t2">Envía un recordatorio 24 horas antes</div></div>
            <label className="switch"><input type="checkbox" /><span className="track"></span></label>
          </div>
          <div className="toggle-row">
            <div className="toggle-copy"><div className="t1">Nueva reserva</div><div className="t2">Notifícame cuando entre una cita nueva</div></div>
            <label className="switch"><input type="checkbox" /><span className="track"></span></label>
          </div>
          <div className="toggle-row">
            <div className="toggle-copy"><div className="t1">Cancelaciones</div><div className="t2">Notifícame cuando un cliente cancele</div></div>
            <label className="switch"><input type="checkbox" /><span className="track"></span></label>
          </div>
        </div>
      </div>

      <div className="save-bar">
        <button className="btn btn-ghost">Descartar cambios</button>
        <button className="btn btn-primary">Guardar cambios</button>
      </div>
    </section>
  )
}
