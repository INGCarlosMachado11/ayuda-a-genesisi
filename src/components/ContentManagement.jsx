import { useState } from 'react';

const assetTypes = ['UAV', 'Personal', 'Vehículo'];
const statuses = ['Activo', 'Patrulla', 'Reserva', 'Mantenimiento'];

function ContentManagement() {
  const [asset, setAsset] = useState({ type: 'UAV', name: '', status: 'Activo', battery: '100' });
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(`Activo ${asset.name || asset.type} preparado para sincronizar con MongoDB.`);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-[30px] border border-white/10 bg-[#06121c]/80 p-6 shadow-glass backdrop-blur-xl">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Gestión de Contenido</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Agregar / editar activos</h3>
          </div>
          <span className="rounded-3xl bg-[#09191f]/90 px-3 py-2 text-xs uppercase tracking-[0.2em] text-cyan-200">Base de datos lista</span>
        </div>

        <form className="grid gap-6 lg:grid-cols-2" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-300">
            Tipo de Activo
            <select
              value={asset.type}
              onChange={(e) => setAsset({ ...asset, type: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-[#0b1117]/90 px-4 py-3 text-white outline-none"
            >
              {assetTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Nombre / Identificador
            <input
              value={asset.name}
              onChange={(e) => setAsset({ ...asset, name: e.target.value })}
              placeholder="UAV-01, Alfa, Vehículo-3"
              className="w-full rounded-2xl border border-white/10 bg-[#0b1117]/90 px-4 py-3 text-white outline-none"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Estado Operativo
            <select
              value={asset.status}
              onChange={(e) => setAsset({ ...asset, status: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-[#0b1117]/90 px-4 py-3 text-white outline-none"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Nivel de Batería
            <input
              type="number"
              value={asset.battery}
              onChange={(e) => setAsset({ ...asset, battery: e.target.value })}
              min="0"
              max="100"
              className="w-full rounded-2xl border border-white/10 bg-[#0b1117]/90 px-4 py-3 text-white outline-none"
            />
          </label>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#050505] transition hover:bg-cyan-300"
            >
              Guardar activo
            </button>
          </div>
        </form>

        {message && <p className="mt-4 rounded-2xl bg-[#071417]/90 px-4 py-3 text-sm text-cyan-200">{message}</p>}
      </div>
    </section>
  );
}

export default ContentManagement;
