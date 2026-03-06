# Sistema de Gestión de Asistencia - ULVT

## 📚 Descripción
Sistema completo de gestión de asistencia académica para la Universidad Luis Vargas Torres (ULVT) con soporte para profesores y estudiantes.

## 🚀 Características

### Para Profesores:
- ✅ Registro de asistencia masivo
- ✅ Vista de estudiantes por carrera
- ✅ Filtros por fecha
- ✅ Estadísticas diarias (Presentes, Ausentes, Pendientes)
- ✅ Exportar asistencia a CSV
- ✅ Habilitar/Deshabilitar lista virtual

### Para Estudiantes:
- ✅ Ver mi asistencia
- ✅ Historial completo de asistencias
- ✅ Estadísticas personales (% de asistencia)
- ✅ Desglose por carrera

### Carreras Disponibles:
1. **Ingeniería de Tecnologías de la Información (ITII)**
2. **Contabilidad y Auditoría (CA)**
3. **Administración de Empresas (AE)**

## 📁 Estructura de Archivos

```
PROGRAMA/
├── index.html              # Página de inicio
├── login.html              # Página de login (profesor/estudiante)
├── attendance.html         # Página principal (asistencia)
├── css/
│   └── style.css          # Estilos personalizados
├── js/
│   ├── app.js             # Funciones generales de la app
│   └── db.js              # Gestión de datos (localStorage)
├── images/                # Carpeta para imágenes
└── README.md              # Este archivo
```

## 🔐 Credenciales de Prueba

### Profesores:
| Email | Contraseña | Materia |
|-------|-----------|---------|
| juan.martinez@utelvt.edu.ec | 123456 | Programación Web |
| maria.lopez@utelvt.edu.ec | 123456 | Base de Datos |
| roberto.diaz@utelvt.edu.ec | 123456 | Análisis Financiero |

### Estudiantes (Ejemplo):
| Email | Contraseña | Carrera |
|-------|-----------|---------|
| carlos.menendez@utelvt.edu.ec | 123456 | ITII |
| ana.rodriguez@utelvt.edu.ec | 123456 | ITII |
| pablo.morales@utelvt.edu.ec | 123456 | CA |
| gabriela.torrejon@utelvt.edu.ec | 123456 | AE |

*Ver más estudiantes en el código de `js/db.js`*

## 🎯 Cómo Usar

### 1. Iniciar la Aplicación
1. Abre el archivo `index.html` en tu navegador
2. Lee la bienvenida y características del sistema
3. Haz clic en "Ingresar" para ir al login

### 2. Iniciar Sesión
1. Selecciona tu tipo de usuario (Estudiante o Profesor)
2. Ingresa tu correo y contraseña
3. Los estudiantes pueden seleccionar su carrera
4. Haz clic en "Ingresar"

### 3. Panel de Profesor
- **Registrar Asistencia:** Usa el botón "Registrar Asistencia" para marcar presentes/ausentes
- **Filtrar:** Selecciona fecha y carrera para filtrar estudiantes
- **Descargar:** Exporta la lista en formato CSV
- **Habilitar Lista:** Activa/desactiva la lista virtual

### 4. Panel de Estudiante
- **Ver Mi Asistencia:** Consulta tu porcentaje de asistencia
- **Historial:** Revisa todas tus asistencias registradas
- **Estadísticas:** Visualiza tu pronóstico de aprobación

## 🛠️ Tecnologías Usadas

- **Frontend:** HTML5, CSS3, Bootstrap 5
- **JavaScript:** Vanilla JS (sin dependencias externas)
- **Almacenamiento:** localStorage (sin SQL)
- **Iconos:** Font Awesome 6.4
- **Diseño Responsivo:** Mobile-First

## 💾 Almacenamiento de Datos

Los datos se almacenan en `localStorage` del navegador:
- `ulvt_data`: Datos principales (profesores, estudiantes, carreras, asistencias)
- `currentUser`: Usuario actual logueado

> **Nota:** Los datos se pierden al limpiar la caché del navegador. Para produccción, se debe usar una base de datos real (SQL, MongoDB, etc.)

## 📱 Responsividad

El sistema está completamente optimizado para:
- 📱 Dispositivos móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

## 🎨 Paleta de Colores

- **Primario:** #c41e3a (Rojo)
- **Secundario:** #27ae60 (Verde)
- **Éxito:** #28a745 (Verde)
- **Peligro:** #dc3545 (Rojo)
- **Información:** #17a2b8 (Cyan)

## 🚦 Próximas Mejoras

- [ ] Integración con base de datos SQL
- [ ] Sistema de autenticación con tokens
- [ ] Más reportes y gráficos estadísticos
- [ ] Notificaciones por correo
- [ ] Sistema de justificantes de inasistencia
- [ ] Panel de administrador
- [ ] Historial de cambios

## 📧 Soporte

Para reportar problemas o sugerencias:
- Email: soporte@ulvt.edu.ec
- Teléfono: +593 7 2 57 2215

## 📜 Licencia

Este proyecto es propiedad de la Universidad Luis Vargas Torres (ULVT)

---

**Versión:** 1.0.0  
**Última actualización:** 5 de Marzo de 2026
