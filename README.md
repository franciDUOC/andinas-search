# Gestor de Mantenimiento

Sistema genérico de gestión de mantenimiento asistido por computadora (CMMS) para plantas industriales. Permite reportar fallas de maquinaria, monitorear su estado en tiempo real, asignar órdenes de trabajo a técnicos y consultar reportes e historial de cada máquina desde el celular, PC o tablet.

**Aplicación publicada:** https://andinasearch.lovable.app/

## Problema que resuelve

El mantenimiento gestionado con bitácoras en papel, planillas y comunicación informal genera pérdida de historial, demoras en la atención de fallas y poco control del gasto en repuestos. Gestor de Mantenimiento centraliza la información en un registro único por máquina.

## Equipo

| Integrante | Rol |
|---|---|
| Francisco Alarcon | Scrum Master |
| Jorge Cifuentes | Lead Developer |
| Mateo Valenzuela | Product Owner y Analista de requisitos |
| Tomas Canales | QA Lead |

Metodología: **Scrum**. Estimación con Planning Poker (escala de Fibonacci). Gestión del backlog en Jira (claves MNT-X).

## Tecnologías

- **Frontend:** React + TypeScript + Tailwind CSS
- **Base de datos, autenticación y tiempo real:** Lovable Cloud (PostgreSQL)
- **Hosting:** Lovable
- **Control de versiones:** GitHub

## Roles de usuario

| Rol | Qué hace |
|---|---|
| Operario | Reporta anomalías (ruido, vibración, fuga) en máximo 3 pasos |
| Técnico | Recibe órdenes, escanea QR de máquinas y consulta historial y manuales |
| Supervisor | Monitorea el panel semafórico, consulta reportes por máquina y asigna órdenes de trabajo |
| Bodega | Gestiona solicitudes de repuestos |
