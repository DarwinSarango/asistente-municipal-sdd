'use client';

import { FormEvent, useState } from 'react';
import { useChatStore } from '../lib/chat-store';
import { ChatResponse } from '../lib/types';
import styles from './chat-assistant.module.css';

export function ChatAssistant() {
  const [message, setMessage] = useState('');
  const { messages, loading, error, sendMessage } = useChatStore();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendMessage(message);
    setMessage('');
  }

  return (
    <main className={styles.shell}>
      <section className={styles.hero}>
        <p className={styles.kicker}>GAD Municipal | NLP simulado</p>
        <h1>Asistente virtual de trámites municipales</h1>
        <p>Consulta requisitos, costos, horarios y tiempos estimados de los trámites disponibles.</p>
      </section>

      <section className={styles.panel} aria-label="Chat municipal">
        <div className={styles.messages}>
          {messages.length === 0 ? <p className={styles.empty}>Ejemplo: ¿Qué necesito para sacar la patente municipal?</p> : null}
          {messages.map((item) => (
            <article key={item.id} className={item.role === 'citizen' ? styles.citizen : styles.assistant}>
              <p>{item.text}</p>
              {item.response ? <ResponseDetails response={item.response} /> : null}
            </article>
          ))}
          {loading ? <p className={styles.loading}>Consultando base municipal simulada...</p> : null}
          {error ? <p className={styles.error}>{error}</p> : null}
        </div>

        <form className={styles.form} onSubmit={onSubmit}>
          <textarea rows={3} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Escribe tu consulta municipal" aria-label="Consulta municipal" />
          <button type="submit" disabled={loading}>Enviar</button>
        </form>
      </section>
    </main>
  );
}

function ResponseDetails({ response }: { response: ChatResponse }) {
  if (response.type === 'answer' && response.tramite) {
    return (
      <div className={styles.card}>
        <h2>{response.tramite.nombre}</h2>
        <p>{response.tramite.descripcion}</p>
        <dl>
          <dt>Costo</dt><dd>{response.tramite.costo ?? 'No disponible'}</dd>
          <dt>Horario</dt><dd>{response.tramite.horario ?? 'No disponible'}</dd>
          <dt>Tiempo estimado</dt><dd>{response.tramite.tiempoEstimado ?? 'No disponible'}</dd>
        </dl>
        <h3>Requisitos</h3>
        <ul>{response.tramite.requisitos.map((req) => <li key={req.descripcion}>{req.descripcion}</li>)}</ul>
      </div>
    );
  }

  if (response.options.length > 0) {
    return <ul className={styles.options}>{response.options.map((option) => <li key={option.id}>{option.nombre}</li>)}</ul>;
  }

  return null;
}
