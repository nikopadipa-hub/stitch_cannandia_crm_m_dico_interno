const prototypes = [
  ["Directorio de clientes", "directorio_de_clientes/code.html"],
  ["Ficha e historia médica", "ficha_e_historia_m_dica/code.html"],
  [
    "Panel de seguimiento y próximas citas",
    "panel_de_seguimiento_y_pr_ximas_citas/code.html",
  ],
  ["Registro de nueva consulta", "registro_de_nueva_consulta/code.html"],
  ["Registro de nuevo paciente", "registro_de_nuevo_paciente/code.html"],
  ["Catálogo terapéutico", "cat_logo_terap_utico_cannandia/code.html"],
] as const;

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-800">
        Sistema interno
      </p>
      <h1 className="mb-3 text-4xl font-semibold text-emerald-950">
        Cannandia Clínico
      </h1>
      <p className="mb-10 text-zinc-600">
        Selecciona una pantalla del prototipo.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {prototypes.map(([title, path]) => (
          <a
            key={path}
            className="rounded-2xl border border-emerald-900/20 bg-white p-5 font-semibold text-emerald-950 transition hover:bg-emerald-50"
            href={`/stitch/${path}`}
          >
            {title}
          </a>
        ))}
      </div>
    </main>
  );
}
