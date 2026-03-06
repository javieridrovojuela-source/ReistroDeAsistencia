// Sistema de gestión de datos simulado
// Este archivo maneja toda la lógica de usuarios, estudiantes y asistencia

class Database {
    constructor() {
        this.init();
    }

    init() {
        // Verificar si ya existen datos en localStorage
        if (!localStorage.getItem('ulvt_data')) {
            this.createInitialData();
        }
    }

    createInitialData() {
        const data = {
            profesores: [
                {
                    id: 'prof001',
                    nombre: 'Dr. Juan Carlos Martínez',
                    email: 'juan.martinez@utelvt.edu.ec',
                    password: '123456',
                    materia: 'Programación Web',
                    activo: true,
                    listaHabilitada: false
                },
                {
                    id: 'prof002',
                    nombre: 'Ing. María López García',
                    email: 'maria.lopez@utelvt.edu.ec',
                    password: '123456',
                    materia: 'Base de Datos',
                    activo: true,
                    listaHabilitada: false
                },
                {
                    id: 'prof003',
                    nombre: 'Lic. Roberto Díaz',
                    email: 'roberto.diaz@utelvt.edu.ec',
                    password: '123456',
                    materia: 'Análisis Financiero',
                    activo: true,
                    listaHabilitada: false
                }
            ],
            carreras: [
                {
                    id: 'car001',
                    nombre: 'Ingeniería de Tecnologías de la Información',
                    codigo: 'ITII',
                    descripcion: 'Carrera enfocada en desarrollo de software y sistemas'
                },
                {
                    id: 'car002',
                    nombre: 'Contabilidad y Auditoría',
                    codigo: 'CA',
                    descripcion: 'Carrera especializada en contabilidad y auditoría empresarial'
                },
                {
                    id: 'car003',
                    nombre: 'Administración de Empresas',
                    codigo: 'AE',
                    descripcion: 'Carrera orientada a la gestión empresarial'
                }
            ],
            estudiantes: [
                // Carrrera ITII
                {
                    id: 'est001',
                    nombre: 'Carlos Eduardo Menéndez',
                    email: 'carlos.menendez@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'ITII',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est002',
                    nombre: 'Ana María Rodríguez',
                    email: 'ana.rodriguez@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'ITII',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est003',
                    nombre: 'Diego Alexander González',
                    email: 'diego.gonzalez@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'ITII',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est004',
                    nombre: 'Laura Fernanda Pérez',
                    email: 'laura.perez@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'ITII',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                // Carrera Contabilidad y Auditoría
                {
                    id: 'est010',
                    nombre: 'Pablo Andrés Morales',
                    email: 'pablo.morales@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'CA',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est011',
                    nombre: 'Mariana José Ruiz',
                    email: 'mariana.ruiz@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'CA',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est012',
                    nombre: 'Javier Luis Contreras',
                    email: 'javier.contreras@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'CA',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                // Carrera Administración de Empresas
                {
                    id: 'est020',
                    nombre: 'Gabriela Sofía Torrejón',
                    email: 'gabriela.torrejon@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'AE',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est021',
                    nombre: 'Miguel Fernando Ortega',
                    email: 'miguel.ortega@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'AE',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                },
                {
                    id: 'est022',
                    nombre: 'Valentina Cruz Guzmán',
                    email: 'valentina.cruz@utelvt.edu.ec',
                    password: '123456',
                    carrera: 'AE',
                    curso: '6to TI',
                    activo: true,
                    asistencias: {}
                }
            ]
        };

        localStorage.setItem('ulvt_data', JSON.stringify(data));
        localStorage.setItem('currentUser', JSON.stringify(null));
    }

    // Autenticación
    login(email, password, tipo) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        let usuario = null;

        if (tipo === 'profesor') {
            usuario = data.profesores.find(p => p.email === email && p.password === password);
        } else if (tipo === 'estudiante') {
            usuario = data.estudiantes.find(e => e.email === email && e.password === password);
        }

        if (usuario) {
            const userSession = {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                tipo: tipo,
                ...usuario
            };
            localStorage.setItem('currentUser', JSON.stringify(userSession));
            return { success: true, user: userSession };
        }

        return { success: false, message: 'Credenciales inválidas' };
    }

    logout() {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }

    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    // Registro
    registrarUsuario(email, password, nombre, tipo, carrera = null) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));

        if (tipo === 'estudiante') {
            const existe = data.estudiantes.some(e => e.email === email);
            if (existe) {
                return { success: false, message: 'El correo ya está registrado' };
            }

            const nuevoEstudiante = {
                id: 'est_' + Date.now(),
                nombre: nombre,
                email: email,
                password: password,
                carrera: carrera || 'ITII',
                curso: '6to TI',
                activo: true,
                asistencias: {}
            };

            data.estudiantes.push(nuevoEstudiante);
            localStorage.setItem('ulvt_data', JSON.stringify(data));
            return { success: true, message: 'Registro exitoso' };
        }

        return { success: false, message: 'Tipo de usuario no válido' };
    }

    // Obtener estudiantes por carrera
    getEstudiantesPorCarrera(carrera) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        return data.estudiantes.filter(e => e.carrera === carrera && e.activo);
    }

    // Obtener todos los estudiantes del curso
    getEstudiantesCurso(curso = '6to TI') {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        return data.estudiantes.filter(e => e.curso === curso && e.activo);
    }

    // Obtener carreras
    getCarreras() {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        return data.carreras;
    }

    // Registrar asistencia
    registrarAsistencia(estudianteId, fecha, presente) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        const estudiante = data.estudiantes.find(e => e.id === estudianteId);

        if (estudiante) {
            if (!estudiante.asistencias[fecha]) {
                estudiante.asistencias[fecha] = [];
            }
            
            const registro = {
                presente: presente,
                hora: new Date().toLocaleTimeString(),
                timestamp: Date.now()
            };

            estudiante.asistencias[fecha] = registro;
            localStorage.setItem('ulvt_data', JSON.stringify(data));
            return { success: true, message: 'Asistencia registrada' };
        }

        return { success: false, message: 'Estudiante no encontrado' };
    }

    // Obtener asistencias de un estudiante
    getAsistenciasEstudiante(estudianteId, fecha) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        const estudiante = data.estudiantes.find(e => e.id === estudianteId);

        if (estudiante && estudiante.asistencias[fecha]) {
            return estudiante.asistencias[fecha];
        }

        return null;
    }

    // Habilitar/Deshabilitar lista
    toggleListaProfesor(profesorId) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        const profesor = data.profesores.find(p => p.id === profesorId);

        if (profesor) {
            profesor.listaHabilitada = !profesor.listaHabilitada;
            localStorage.setItem('ulvt_data', JSON.stringify(data));
            return { success: true, estado: profesor.listaHabilitada };
        }

        return { success: false, message: 'Profesor no encontrado' };
    }

    // Obtener estado de lista del profesor
    getEstadoLista(profesorId) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        const profesor = data.profesores.find(p => p.id === profesorId);
        return profesor ? profesor.listaHabilitada : false;
    }

    // Obtener resumen de asistencias
    getResumenAsistencias(estudianteId, mes = null) {
        const data = JSON.parse(localStorage.getItem('ulvt_data'));
        const estudiante = data.estudiantes.find(e => e.id === estudianteId);

        if (!estudiante) return null;

        const asistencias = estudiante.asistencias;
        let presente = 0;
        let ausente = 0;
        let total = 0;

        for (const fecha in asistencias) {
            if (mes === null || fecha.includes(mes)) {
                total++;
                if (asistencias[fecha].presente) {
                    presente++;
                } else {
                    ausente++;
                }
            }
        }

        return {
            presente,
            ausente,
            total,
            porcentaje: total > 0 ? ((presente / total) * 100).toFixed(2) : 0
        };
    }
}

// Instancia global de la base de datos
const db = new Database();
