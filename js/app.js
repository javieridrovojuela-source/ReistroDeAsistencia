// Funciones generales de la aplicación

class AppHelper {
    // Verificar si el usuario está logueado
    static isLoggedIn() {
        const user = localStorage.getItem('currentUser');
        return user && JSON.parse(user) !== null;
    }

    // Verificar tipo de usuario
    static isProfesor() {
        const user = db.getCurrentUser();
        return user && user.tipo === 'profesor';
    }

    static isEstudiante() {
        const user = db.getCurrentUser();
        return user && user.tipo === 'estudiante';
    }

    // Redirigir si no está logueado
    static requireLogin() {
        if (!this.isLoggedIn()) {
            window.location.href = 'login.html';
        }
    }

    // Redirigir si no es profesor
    static requireProfesor() {
        this.requireLogin();
        if (!this.isProfesor()) {
            alert('Acceso denegado: Se requiere permisos de profesor');
            window.location.href = 'index.html';
        }
    }

    // Redirigir si no es estudiante
    static requireEstudiante() {
        this.requireLogin();
        if (!this.isEstudiante()) {
            alert('Acceso denegado: Se requiere ser estudiante');
            window.location.href = 'index.html';
        }
    }

    // Cerrar sesión
    static logout() {
        db.logout();
        window.location.href = 'index.html';
    }

    // Mostrar notificación
    static showNotification(message, type = 'success', duration = 3000) {
        const alertBox = document.createElement('div');
        alertBox.className = `alert alert-${type}-custom`;
        alertBox.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            ${message}
        `;
        alertBox.style.position = 'fixed';
        alertBox.style.top = '20px';
        alertBox.style.right = '20px';
        alertBox.style.zIndex = '9999';
        alertBox.style.maxWidth = '400px';
        alertBox.style.animation = 'slideIn 0.3s ease-in';

        document.body.appendChild(alertBox);

        setTimeout(() => {
            alertBox.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                alertBox.remove();
            }, 300);
        }, duration);
    }

    // Formatear fecha
    static formatDate(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Formatear hora
    static formatTime(time) {
        if (typeof time === 'string') {
            return time;
        }
        return new Date(time).toLocaleTimeString('es-ES');
    }

    // Obtener fecha actual en formato YYYY-MM-DD
    static getTodayDate() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }

    // Validar email
    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Validar contraseña
    static validatePassword(password) {
        return password.length >= 6;
    }

    // Generar tabla HTML desde datos
    static generateTable(data, columns, actions = null) {
        let html = '<table class="table table-custom"><thead><tr>';
        
        columns.forEach(col => {
            html += `<th>${col}</th>`;
        });

        if (actions) {
            html += '<th>Acciones</th>';
        }

        html += '</tr></thead><tbody>';

        data.forEach((item, index) => {
            html += '<tr>';
            columns.forEach(col => {
                const value = item[col.toLowerCase()] || '';
                html += `<td>${value}</td>`;
            });

            if (actions) {
                html += '<td>';
                actions.forEach(action => {
                    html += `<button class="btn btn-sm ${action.class}" onclick="${action.onclick}(${index})" title="${action.title}">
                        <i class="fas fa-${action.icon}"></i>
                    </button>`;
                });
                html += '</td>';
            }

            html += '</tr>';
        });

        html += '</tbody></table>';
        return html;
    }

    // Crear navbar para usuario logueado
    static createNavbar() {
        const user = db.getCurrentUser();
        if (!user) return '';

        const tipoUsuario = user.tipo === 'profesor' ? 'Profesor' : 'Estudiante';

        return `
            <nav class="navbar navbar-expand-lg navbar-custom">
                <div class="container-fluid">
                    <a class="navbar-brand" href="index.html">
                        <i class="fas fa-university"></i> ULVT
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav ms-auto">
                            <li class="nav-item">
                                <span class="nav-link">
                                    <i class="fas fa-user-circle"></i> ${user.nombre}
                                </span>
                            </li>
                            <li class="nav-item">
                                <span class="nav-link badge badge-secondary">${tipoUsuario}</span>
                            </li>
                            <li class="nav-item">
                                <button class="btn btn-logout" onclick="AppHelper.logout()">
                                    <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        `;
    }

    // Crear carrera badge
    static getCarreraBadge(codigo) {
        const carreras = {
            'ITII': { nombre: 'Ingeniería TI', color: '#c41e3a' },
            'CA': { nombre: 'Contabilidad', color: '#27ae60' },
            'AE': { nombre: 'Administración', color: '#17a2b8' }
        };

        const carrera = carreras[codigo] || { nombre: codigo, color: '#666' };
        return `<span class="badge-custom badge-carrera" style="background-color: ${carrera.color};">${carrera.nombre}</span>`;
    }

    // Check de elemento visible
    static isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Scroll suave
    static smoothScroll(element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }

    // Copiar al portapapeles
    static copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('Copiado al portapapeles', 'success');
        }).catch(() => {
            this.showNotification('Error al copiar', 'error');
        });
    }

    // Descargar como CSV
    static downloadCSV(data, filename = 'data.csv') {
        let csv = '';
        
        // Headers
        const headers = Object.keys(data[0]);
        csv += headers.join(',') + '\n';

        // Rows
        data.forEach(row => {
            const values = headers.map(header => {
                const value = row[header];
                return typeof value === 'string' ? `"${value}"` : value;
            });
            csv += values.join(',') + '\n';
        });

        // Crear blob y descargar
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        window.URL.revokeObjectURL(url);
    }

    // Animar elementos al scroll
    static observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.card-custom, .section-custom').forEach(el => {
            observer.observe(el);
        });
    }
}

// Ejecutar cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    AppHelper.observeElements();
});
