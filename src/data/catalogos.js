// Catálogos y constantes globales de la Mesa de Ayuda
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN_DEPENDENCIA: 'admin_dependencia',
  USUARIO_COMUN: 'usuario_comun',
}

export const ROLE_LABELS = {
  super_admin: 'Administrador Estatal',
  admin_dependencia: 'Administrador de Dependencia',
  usuario_comun: 'Usuario Operativo',
}

export const ESTADOS_OFICIO = {
  EN_REVISION: 'en_revision',
  PRIORITARIA: 'prioritaria',
  EN_PROCESO: 'en_proceso',
  RESUELTA: 'resuelta',
}

export const ESTADO_LABELS = {
  en_revision: 'En revisión',
  prioritaria: 'Prioritaria',
  en_proceso: 'En proceso',
  resuelta: 'Resuelta',
  nuevo: 'Nuevo',
  abierto: 'Abierto',
  asignado: 'Asignado',
  en_progreso: 'En progreso',
  resuelto: 'Resuelto',
  cerrado: 'Cerrado',
  cancelado: 'Cancelado',
}

export const PRIORIDADES = {
  ALTA: 'alta',
  MEDIA: 'media',
  BAJA: 'baja',
}

export const PRIORIDAD_LABELS = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
  critica: 'Crítica',
}

export const ESTADOS_EN_SEGUIMIENTO = ['en_proceso', 'prioritaria']
export const ESTADOS_PENDIENTES = ['en_revision']

// Meta institucional de tiempo de resolución (horas)
export const OBJETIVO_HORAS_RESOLUCION = 24

export const NIVELES = [
  'Director General',
  'Director',
  'Subdirector',
  'Jefe de Área',
  'Coordinador',
  'Analista / Operativo',
  'Enlace / Auxiliar',
]

export const NIVELES_DIRECTIVOS = ['Director General', 'Director', 'Subdirector']

export const PERMISOS_POR_ROL = {
  super_admin: 'Acceso Completo',
  admin_dependencia: 'Acceso Sectorial',
  usuario_comun: 'Modo Operativo',
}

export const DIAS_REPORTE = Array.from({ length: 7 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - (6 - i))
  return d.toISOString().slice(0, 10)
})

export const getDestinoId = (oficio) => oficio.dependenciaDestinoId ?? oficio.dependenciaId