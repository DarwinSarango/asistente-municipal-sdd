-- CreateTable
CREATE TABLE "Party" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nombre" TEXT NOT NULL,
    "correo" TEXT,
    "telefono" TEXT,
    "tipo" TEXT NOT NULL,
    "cargo" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Accountability" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tipo" TEXT NOT NULL,
    "commissionerId" TEXT NOT NULL,
    "responsibleId" TEXT NOT NULL,
    "objetoId" TEXT,
    "objetoTipo" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'pendiente',
    "fechaInicio" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaFin" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Accountability_commissionerId_fkey" FOREIGN KEY ("commissionerId") REFERENCES "Party" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Accountability_responsibleId_fkey" FOREIGN KEY ("responsibleId") REFERENCES "Party" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TipoTramite" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ReglaNegocio" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "codigo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "tipoTramiteId" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ReglaNegocio_tipoTramiteId_fkey" FOREIGN KEY ("tipoTramiteId") REFERENCES "TipoTramite" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Tramite" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tipoTramiteId" TEXT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "costo" TEXT,
    "horario" TEXT,
    "tiempoEstimado" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "Tramite_tipoTramiteId_fkey" FOREIGN KEY ("tipoTramiteId") REFERENCES "TipoTramite" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Tramite" ("activo", "costo", "descripcion", "horario", "id", "nombre", "tiempoEstimado") SELECT "activo", "costo", "descripcion", "horario", "id", "nombre", "tiempoEstimado" FROM "Tramite";
DROP TABLE "Tramite";
ALTER TABLE "new_Tramite" RENAME TO "Tramite";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
