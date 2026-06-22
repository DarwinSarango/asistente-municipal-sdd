'use client';

import { FormEvent, useEffect, useState } from 'react';
import { TramiteAdmin, TramiteInput, tramitesApi } from '../lib/tramites-api';
import styles from './tramites-admin.module.css';

const emptyForm: TramiteInput = {
  nombre: '',
  descripcion: '',
  costo: '',
  horario: '',
  tiempoEstimado: '',
  activo: true,
  requisitos: [{ descripcion: '', obligatorio: true }],
  keywords: [{ valor: '', peso: 1 }]
};

export function TramitesAdmin() {
  const [tramites, setTramites] = useState<TramiteAdmin[]>([]);
  const [form, setForm] = useState<TramiteInput>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    void loadTramites();
  }, []);

  async function loadTramites() {
    setTramites(await tramitesApi.list());
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const payload = clean(form);
      if (editingId) await tramitesApi.update(editingId, payload);
      else await tramitesApi.create(payload);
      setMessage(editingId ? 'Trámite actualizado.' : 'Trámite creado.');
      setEditingId(null);
      setForm(emptyForm);
      await loadTramites();
    } catch {
      setError('No se pudo guardar el trámite. Revisa los campos obligatorios.');
    }
  }

  async function onDelete(id: string) {
    setError('');
    setMessage('');
    try {
      await tramitesApi.remove(id);
      setMessage('Trámite desactivado.');
      await loadTramites();
    } catch {
      setError('No se pudo desactivar el trámite.');
    }
  }

  function edit(tramite: TramiteAdmin) {
    setEditingId(tramite.id);
    setForm({
      nombre: tramite.nombre,
      descripcion: tramite.descripcion,
      costo: tramite.costo ?? '',
      horario: tramite.horario ?? '',
      tiempoEstimado: tramite.tiempoEstimado ?? '',
      activo: tramite.activo,
      requisitos: tramite.requisitos.map(({ descripcion, obligatorio }) => ({ descripcion, obligatorio })),
      keywords: tramite.keywords.map(({ valor, peso }) => ({ valor, peso }))
    });
  }

  return (
    <main className={styles.shell}>
      <section className={styles.header}>
        <p>API administrativa simulada sin login para práctica local</p>
        <h1>Administración de trámites municipales</h1>
      </section>

      <section className={styles.grid}>
        <form className={styles.form} onSubmit={onSubmit} aria-label="Formulario de trámite">
          <h2>{editingId ? 'Editar trámite' : 'Nuevo trámite'}</h2>
          <input aria-label="Nombre" value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} placeholder="Nombre" />
          <textarea aria-label="Descripción" value={form.descripcion} onChange={(event) => setForm({ ...form, descripcion: event.target.value })} placeholder="Descripción" />
          <input aria-label="Costo" value={form.costo} onChange={(event) => setForm({ ...form, costo: event.target.value })} placeholder="Costo" />
          <input aria-label="Horario" value={form.horario} onChange={(event) => setForm({ ...form, horario: event.target.value })} placeholder="Horario" />
          <input aria-label="Tiempo estimado" value={form.tiempoEstimado} onChange={(event) => setForm({ ...form, tiempoEstimado: event.target.value })} placeholder="Tiempo estimado" />
          <label className={styles.checkbox}><input type="checkbox" checked={form.activo} onChange={(event) => setForm({ ...form, activo: event.target.checked })} /> Activo</label>
          <textarea aria-label="Requisitos" value={form.requisitos.map((item) => item.descripcion).join('\n')} onChange={(event) => setForm({ ...form, requisitos: lines(event.target.value).map((descripcion) => ({ descripcion, obligatorio: true })) })} placeholder="Un requisito por línea" />
          <textarea aria-label="Palabras clave" value={form.keywords.map((item) => item.valor).join('\n')} onChange={(event) => setForm({ ...form, keywords: lines(event.target.value).map((valor) => ({ valor, peso: 1 })) })} placeholder="Una palabra clave por línea" />
          {error ? <p className={styles.error}>{error}</p> : null}
          {message ? <p className={styles.message}>{message}</p> : null}
          <div className={styles.actions}>
            <button type="submit">{editingId ? 'Actualizar' : 'Crear'}</button>
            <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Limpiar</button>
          </div>
        </form>

        <div className={styles.list}>
          <h2>Trámites registrados</h2>
          {tramites.map((tramite) => (
            <article key={tramite.id} className={styles.card}>
              <div>
                <h3>{tramite.nombre}</h3>
                <p>{tramite.descripcion}</p>
                <span className={tramite.activo ? styles.active : styles.inactive}>{tramite.activo ? 'Activo' : 'Inactivo'}</span>
              </div>
              <div className={styles.actions}>
                <button type="button" onClick={() => edit(tramite)}>Editar</button>
                <button type="button" onClick={() => void onDelete(tramite.id)}>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function lines(value: string) {
  return value.split('\n').map((line) => line.trim()).filter(Boolean);
}

function clean(form: TramiteInput): TramiteInput {
  return {
    ...form,
    nombre: form.nombre.trim(),
    descripcion: form.descripcion.trim(),
    costo: form.costo.trim(),
    horario: form.horario.trim(),
    tiempoEstimado: form.tiempoEstimado.trim(),
    requisitos: form.requisitos.filter((item) => item.descripcion.trim()).map((item) => ({ ...item, descripcion: item.descripcion.trim() })),
    keywords: form.keywords.filter((item) => item.valor.trim()).map((item) => ({ ...item, valor: item.valor.trim() }))
  };
}
