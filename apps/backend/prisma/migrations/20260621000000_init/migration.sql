CREATE TABLE "Tramite" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "nombre" TEXT NOT NULL,
  "descripcion" TEXT NOT NULL,
  "costo" TEXT,
  "horario" TEXT,
  "tiempoEstimado" TEXT,
  "activo" BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE "Requisito" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "tramiteId" TEXT NOT NULL,
  "descripcion" TEXT NOT NULL,
  "obligatorio" BOOLEAN NOT NULL DEFAULT true,
  "orden" INTEGER NOT NULL,
  CONSTRAINT "Requisito_tramiteId_fkey" FOREIGN KEY ("tramiteId") REFERENCES "Tramite" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "Keyword" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "tramiteId" TEXT NOT NULL,
  "valor" TEXT NOT NULL,
  "peso" INTEGER NOT NULL DEFAULT 1,
  CONSTRAINT "Keyword_tramiteId_fkey" FOREIGN KEY ("tramiteId") REFERENCES "Tramite" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "ConversationSession" (
  "sessionId" TEXT NOT NULL PRIMARY KEY,
  "lastTramiteId" TEXT,
  "pendingCandidateIds" TEXT,
  "clarificationAttempts" INTEGER NOT NULL DEFAULT 0,
  "updatedAt" DATETIME NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
