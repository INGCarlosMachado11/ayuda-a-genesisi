const accessEntries = [
  { ip: '192.168.10.12', user: 'admin@comando.mil.ve', date: '2026-05-02 08:15:12', status: 'Concedido' },
  { ip: '192.168.10.14', user: 'uav-piloto', date: '2026-05-02 08:18:47', status: 'Denegado' },
  { ip: '192.168.10.21', user: 'logistica', date: '2026-05-02 08:23:05', status: 'Concedido' },
  { ip: '192.168.10.07', user: 'drone-alpha', date: '2026-05-02 08:27:31', status: 'Concedido' }
];

function AccessLog() {
  return (
    <section className="rounded-[30px] border border-white/10 bg-[#06121c]/80 p-6 shadow-glass backdrop-blur-xl">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Bitácora de Acceso</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Historial de logins</h3>
        </div>
        <span className="rounded-3xl bg-[#09191f]/90 px-3 py-2 text-xs uppercase tracking-[0.2em] text-cyan-200">Registro en vivo</span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10 text-sm text-slate-200">
          <thead>
            <tr>
              <th className="whitespace-nowrap px-4 py-3 text-left uppercase tracking-[0.2em] text-cyan-300">IP</th>
              <th className="whitespace-nowrap px-4 py-3 text-left uppercase tracking-[0.2em] text-cyan-300">Usuario</th>
              <th className="whitespace-nowrap px-4 py-3 text-left uppercase tracking-[0.2em] text-cyan-300">Fecha</th>
              <th className="whitespace-nowrap px-4 py-3 text-left uppercase tracking-[0.2em] text-cyan-300">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {accessEntries.map((entry, index) => (
              <tr key={index} className="hover:bg-white/5">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-cyan-100">{entry.ip}</td>
                <td className="px-4 py-3">{entry.user}</td>
                <td className="px-4 py-3">{entry.date}</td>
                <td className={`px-4 py-3 font-semibold ${entry.status === 'Concedido' ? 'text-cyan-300' : 'text-red-400'}`}>
                  {entry.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AccessLog;
