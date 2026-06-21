# Trámites Simulados

La base de conocimiento local incluye estos 10 trámites municipales iniciales:

1. Patente municipal
2. Permiso de construcción
3. Pago predial
4. Licencia de funcionamiento
5. Certificado de uso de suelo
6. Certificado de no adeudar
7. Permiso para evento público
8. Permiso de publicidad exterior
9. Actualización de catastro
10. Solicitud de conexión de agua potable

Cada trámite tiene requisitos, costo referencial, horario, tiempo estimado y palabras clave simuladas en `apps/backend/prisma/seed.ts`.

Para cargar los datos:

```bash
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
```
