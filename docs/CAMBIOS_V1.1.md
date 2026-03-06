# 🔄 CAMBIOS REALIZADOS - Sistema ULVT

## Fecha: 5 de Marzo de 2026

### ✅ Actualización Rojo & Verde + Registro

---

## 📋 Cambios Implementados

### 1. **Cambio de Colores Corporativos**
- **De:** Azul (#0a2f44) y Oro (#c49a2b)
- **A:** Rojo (#c41e3a) y Verde (#27ae60)
- **Archivos afectados:**
  - `css/style.css` - Actualización de variables CSS raíz
  - `login.html` - Botones y estilos
  - `index.html` - Componentes del sitio
  - `attendance.html` - Panel de asistencia

### 2. **Nueva Página de Registro**
- **Archivo:** `register.html` (completamente nueva)
- **Características:**
  - ✅ Formulario de registro con validación en tiempo real
  - ✅ Selector de tipo de usuario (Estudiante/Profesor)
  - ✅ Campo de email con dominio @utelvt.edu.ec (separado para mejor UX)
  - ✅ Campo de contraseña con confirmación
  - ✅ Selector de carrera (solo para estudiantes)
  - ✅ Botones de Google y Microsoft (diseño, aún en desarrollo)
  - ✅ Validaciones completas de campos
  - ✅ Logo de la universidad (images.png)

### 3. **Actualización del Login**
- **Archivo:** `login.html`
- **Cambios:**
  - ✅ Botón "Registrarse" ahora redirige a `register.html`
  - ✅ Agregado logo/sello de la universidad (images.png)
  - ✅ Cambio de colores a rojo/verde
  - ✅ Nuevos botones sociales (Google y Microsoft) - diseño solo
  - ✅ Mejor estructura visual
  - ✅ Placeholder actualizado a @utelvt.edu.ec

### 4. **Cambio de Dominio de Email**
- **De:** @ulvt.edu.ec
- **A:** @utelvt.edu.ec
- **Archivos actualizados:**
  - `js/db.js` - 13 emails actualizados en la base de datos
  - `login.html` - Placeholder actualizado
  - `register.html` - Email con validación del nuevo dominio
  - `README.md` - Credenciales actualizadas
  - `GUIA_RAPIDA.html` - Tabla de credenciales actualizada

### 5. **Imagen del Sello de la Universidad**
- **Archivo:** `images.png` (ya existía)
- **Implementado en:**
  - `login.html` - Logo en el header (60x60px)
  - `register.html` - Logo en el header (60x60px)
  - Filtro `drop-shadow` para mejor visualización
  - Responsive y compatible con todos los navegadores

### 6. **Botones Sociales**
- **Estado:** Diseño implementado, funcionalidad en desarrollo
- **Ubicaciones:**
  - Login: Google y Microsoft
  - Registro: Google y Microsoft
- **Mensajes:** Notificaciones informativas cuando se hace clic
- **Próxima fase:** Integración OAuth con Google y Microsoft

---

## 📂 Archivos Nuevos

```
register.html (650+ líneas)
  ├── Selección de tipo de usuario
  ├── Campos de registro validados
  ├── Botones sociales
  └── Redirección a login
```

## 🔧 Archivos Modificados

```
css/style.css
  └── Cambio de colores CSS raíz

login.html
  ├── Colores rojo/verde
  ├── Logo de universidad
  ├── Botones sociales
  ├── Link a register.html
  └── Placeholder de email actualizado

js/db.js
  └── 13 emails @utelvt.edu.ec

README.md
  └── Credenciales actualizadas

GUIA_RAPIDA.html
  └── Tabla de credenciales actualizada
```

---

## 🎨 Nuevo Esquema de Colores

```
Primary (Rojo):        #c41e3a
Secondary (Verde):     #27ae60
Rojo Oscuro:          #8b1428
Verde Oscuro:         #229954
Éxito:                #28a745
Peligro:              #dc3545
```

---

## 📝 Nuevas Credenciales

### Profesores:
- juan.martinez@**utelvt**.edu.ec | 123456
- maria.lopez@**utelvt**.edu.ec | 123456
- roberto.diaz@**utelvt**.edu.ec | 123456

### Estudiantes:
- carlos.menendez@**utelvt**.edu.ec | 123456
- ana.rodriguez@**utelvt**.edu.ec | 123456
- pablo.morales@**utelvt**.edu.ec | 123456
- gabriela.torrejon@**utelvt**.edu.ec | 123456
- *(Más en la base de datos)*

---

## 🚀 Cómo Probar

### Paso 1: Registro
1. Abre `login.html`
2. Haz clic en **"Registrarse"** (botón verde)
3. Se abre `register.html`
4. Completa el formulario:
   - Nombre: Ej. "Juan Pérez"
   - Email user: Ej. "juan.perez" (sin dominio)
   - Contraseña: Mínimo 6 caracteres
   - Confirmar: Misma contraseña
   - Carrera: (Solo si es estudiante)
5. Haz clic en **"Registrarse"**
6. Se redirige al login automáticamente

### Paso 2: Login
1. En `login.html`, selecciona tu tipo de usuario
2. Ingresa el email con el nuevo dominio
3. Ingresa tu contraseña
4. Haz clic en **"Ingresar"**
5. Se abre el panel de `attendance.html`

### Paso 3: Botones Sociales
1. Haz clic en **Google** o **Microsoft**
2. Verás una notificación informativa
3. En futuro: Se integrarán OAuth

---

## 🎯 Próximos Pasos

- [ ] Integrar OAuth de Google
- [ ] Integrar OAuth de Microsoft
- [ ] Recuperación de contraseña por email
- [ ] Verificación de email
- [ ] Términos y condiciones
- [ ] Política de privacidad

---

## 📊 Resumen

| Aspecto | Anterior | Actual |
|--------|----------|--------|
| Colores | Azul/Oro | Rojo/Verde |
| Dominio | @ulvt.edu.ec | @utelvt.edu.ec |
| Páginas | 3 | 4 (+ register.html) |
| Registro | No funcional | Completamente funcional |
| Logo | Ausente | Presente en login y registro |
| Botones Sociales | No | Sí (diseño) |

---

**Estado:** ✅ Completado y Listo para Usar
**Versión:** 1.1.0
**Fecha:** 5 de Marzo de 2026
