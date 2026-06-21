const auditEntries = [
  { time: '08:12:33', event: 'Activo UAV-01 movido a sector Delta', severity: 'Alerta' },
  { time: '08:14:05', event: 'Nuevo usuario creado: operador-bravo', severity: 'Info' },
  { time: '08:16:22', event: 'Cambio de permisos en Unidad MK-23', severity: 'Crítico' },
  { time: '08:19:11', event: 'Sesión iniciada por admin@comando.mil.ve', severity: 'Info' }
];

function SystemAudit() {
  return (
    <section className="rounded-[30px] border border-white/10 bg-[#06121c]/80 p-6 shadow-glass backdrop-blur-xl">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Auditoría de Sistema</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Registro de acciones críticas</h3>
        </div>
        <span className="rounded-3xl bg-[#09191f]/90 px-3 py-2 text-xs uppercase tracking-[0.2em] text-cyan-200">Seguridad</span>
      </div>

      <div className="space-y-4">
        {auditEntries.map((entry, index) => (
          <div key={index} className="rounded-3xl border border-white/10 bg-[#0b1320]/90 px-5 py-4 text-sm text-slate-200 shadow-[inset_0_0_20px_rgba(0,242,255,0.05)]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-cyan-300">[{entry.time}]</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                entry.severity === 'Crítico'
                  ? 'bg-red-500/15 text-red-300'
                  : 'bg-cyan-500/10 text-cyan-200'
              }`}>
                {entry.severity}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-300">{entry.event}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SystemAudit;
