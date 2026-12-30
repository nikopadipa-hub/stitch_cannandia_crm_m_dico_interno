export default function Home() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">C</span>
          <div>
            <strong>Cannandia</strong>
            <small>Clínico</small>
          </div>
        </div>
        <nav aria-label="Navegación principal">
          <a className="nav-item active" href="#">
            Panel
          </a>
          <a className="nav-item" href="#">
            Clientes
          </a>
          <a className="nav-item" href="#">
            Consultas
          </a>
          <a className="nav-item" href="#">
            Próximas citas
          </a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="eyebrow">Sistema interno</p>
            <h1>Seguimiento de clientes</h1>
            <p>Organiza pacientes, consultas y próximas citas desde un solo lugar.</p>
          </div>
          <button className="primary-button" type="button">
            Nuevo paciente
          </button>
        </header>

        <section className="summary-grid" aria-label="Resumen">
          <article className="summary-card">
            <span>Clientes activos</span>
            <strong>—</strong>
            <small>Base de datos pendiente</small>
          </article>
          <article className="summary-card">
            <span>Consultas de hoy</span>
            <strong>—</strong>
            <small>Sin citas registradas</small>
          </article>
          <article className="summary-card accent-card">
            <span>Seguimientos próximos</span>
            <strong>—</strong>
            <small>Agenda pendiente</small>
          </article>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Actividad reciente</h2>
              <p>Las consultas y cambios aparecerán aquí.</p>
            </div>
          </div>
          <div className="empty-state">
            <div className="empty-icon">C</div>
            <h3>Empieza por registrar un paciente</h3>
            <p>
              Después podrás añadir consultas, historia médica y próximas citas.
            </p>
            <button className="secondary-button" type="button">
              Registrar paciente
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
