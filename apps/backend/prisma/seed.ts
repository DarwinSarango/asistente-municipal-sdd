import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const tramites = [
  { id: 'patente-municipal', nombre: 'Patente municipal', descripcion: 'Autorización municipal para ejercer una actividad económica.', costo: 'USD 25 referencial', horario: 'Lunes a viernes, 08h00 a 17h00', tiempoEstimado: '2 días laborables', keywords: ['patente', 'negocio', 'actividad economica', 'comercio'], requisitos: ['Copia de cédula', 'RUC o RIMPE', 'Formulario de solicitud', 'Certificado de no adeudar al municipio'] },
  { id: 'permiso-construccion', nombre: 'Permiso de construcción', descripcion: 'Autorización para obras de construcción dentro del cantón.', costo: 'Según área de construcción', horario: 'Lunes a viernes, 08h00 a 16h30', tiempoEstimado: '5 días laborables', keywords: ['construccion', 'obra', 'edificar', 'planos'], requisitos: ['Solicitud firmada', 'Planos aprobados', 'Copia de escritura', 'Certificado de línea de fábrica'] },
  { id: 'pago-predial', nombre: 'Pago predial', descripcion: 'Pago anual del impuesto predial urbano o rural.', costo: 'Según avalúo catastral', horario: 'Lunes a viernes, 08h00 a 17h00', tiempoEstimado: 'Inmediato', keywords: ['predial', 'impuesto', 'catastro', 'casa'], requisitos: ['Número de predio', 'Cédula del propietario'] },
  { id: 'licencia-funcionamiento', nombre: 'Licencia de funcionamiento', descripcion: 'Permiso para funcionamiento de establecimientos comerciales.', costo: 'USD 30 referencial', horario: 'Lunes a viernes, 08h00 a 17h00', tiempoEstimado: '3 días laborables', keywords: ['licencia', 'funcionamiento', 'local', 'establecimiento'], requisitos: ['Patente municipal vigente', 'Permiso de bomberos', 'RUC', 'Formulario de inspección'] },
  { id: 'uso-suelo', nombre: 'Certificado de uso de suelo', descripcion: 'Documento que indica la compatibilidad de una actividad con el uso del suelo.', costo: 'USD 10 referencial', horario: 'Lunes a viernes, 08h00 a 16h30', tiempoEstimado: '2 días laborables', keywords: ['uso de suelo', 'suelo', 'compatibilidad', 'zona'], requisitos: ['Solicitud', 'Clave catastral', 'Descripción de actividad'] },
  { id: 'certificado-no-adeudar', nombre: 'Certificado de no adeudar', descripcion: 'Certifica que el ciudadano no mantiene deudas municipales registradas.', costo: 'USD 5 referencial', horario: 'Lunes a viernes, 08h00 a 17h00', tiempoEstimado: 'Inmediato', keywords: ['no adeudar', 'deudas', 'certificado', 'paz y salvo'], requisitos: ['Cédula', 'Comprobante de pago de tasa'] },
  { id: 'permiso-evento-publico', nombre: 'Permiso para evento público', descripcion: 'Autorización para realizar eventos públicos en espacios municipales.', costo: 'USD 20 referencial', horario: 'Lunes a viernes, 08h00 a 16h00', tiempoEstimado: '4 días laborables', keywords: ['evento', 'publico', 'fiesta', 'espacio publico'], requisitos: ['Solicitud del organizador', 'Plan de contingencia', 'Permiso de uso de espacio', 'Copia de cédula'] },
  { id: 'permiso-publicidad', nombre: 'Permiso de publicidad exterior', descripcion: 'Autorización para colocar rótulos o publicidad exterior.', costo: 'Según dimensiones', horario: 'Lunes a viernes, 08h00 a 16h30', tiempoEstimado: '3 días laborables', keywords: ['publicidad', 'rotulo', 'letrero', 'valla'], requisitos: ['Diseño del rótulo', 'Ubicación propuesta', 'Autorización del propietario'] },
  { id: 'actualizacion-catastro', nombre: 'Actualización de catastro', descripcion: 'Actualización de datos del predio en el catastro municipal.', costo: 'Sin costo referencial', horario: 'Lunes a viernes, 08h00 a 16h30', tiempoEstimado: '5 días laborables', keywords: ['catastro', 'actualizacion', 'predio', 'terreno'], requisitos: ['Escritura inscrita', 'Cédula del propietario', 'Formulario catastral'] },
  { id: 'conexion-agua', nombre: 'Solicitud de conexión de agua potable', descripcion: 'Solicitud para nueva conexión de agua potable municipal.', costo: 'Según inspección técnica', horario: 'Lunes a viernes, 08h00 a 16h00', tiempoEstimado: '7 días laborables', keywords: ['agua', 'conexion', 'potable', 'alcantarillado'], requisitos: ['Solicitud', 'Copia de cédula', 'Documento del predio', 'Croquis de ubicación'] }
];

async function main() {
  for (const tramite of tramites) {
    await prisma.tramite.upsert({
      where: { id: tramite.id },
      update: {},
      create: {
        id: tramite.id,
        nombre: tramite.nombre,
        descripcion: tramite.descripcion,
        costo: tramite.costo,
        horario: tramite.horario,
        tiempoEstimado: tramite.tiempoEstimado,
        keywords: { create: tramite.keywords.map((valor, index) => ({ id: `${tramite.id}-kw-${index + 1}`, valor, peso: index === 0 ? 3 : 2 })) },
        requisitos: { create: tramite.requisitos.map((descripcion, index) => ({ id: `${tramite.id}-req-${index + 1}`, descripcion, orden: index + 1 })) }
      }
    });
  }
}

main()
  .finally(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
