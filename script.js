/* =========================================
   1. BASE DE DATOS
   ========================================= */
const dbCursos = {
    ipn: {
        titulo: "IPN",
        precio: { online: "$5,000", presencial: "$5,000" },
        color: "#6f1c46", 
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    unam: {
        titulo: "UNAM",
        precio: { online: "$5,000", presencial: "$5,000" },
        color: "#1c3d6f",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    uam: {
        titulo: "UAM",
        precio: { online: "$4,000", presencial: "$4,000" },
        color: "#3c78bcff",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    uaemex: {
        titulo: "UAEMEX",
        precio: { online: "$3,000", presencial: "$4,500" },
        color: "#2e7d32",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    uady: {
        titulo: "UADY",
        precio: { online: "$5,000", presencial: null }, // Presencial es NULL
        color: "#919136ff",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    comipems: {
        titulo: "ECOEMS (Media Superior)",
        precio: { online: "$5,000", presencial: "$5,000" },
        color: "#d18b29ff",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    uv: {
        titulo: "UV",
        precio: { online: "$3,000", presencial: "$7,194" },
        color: "#2e9d2aff",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    tecnm: {
        titulo: "TECNM",
        precio: { online: "$3,000", presencial: "$7,194" },
        color: "#782828ff",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    uaslp: {
        titulo: "UASLP",
        precio: { online: "$7,000", presencial: "$7,000" },
        color: "#25639aff",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    },
    uaeh: {
        titulo: "UAEH",
        precio: { online: "$3,000", presencial: "$4,000" },
        color: "rgb(228, 148, 43)",
        temario: ["Preparación por áreas", "Estrategia de Exam Hacking", "Material Micro-Learning", "Simulacros Hiper-Realismo", "Banco de Preguntas Históricas", "4 exámenes simulacro"],
        horarios: ["Matutino: Lun-Jue 09:00 - 11:30", "Vespertino: Lun-Jue 16:00 - 18:30", "Sábado: 09:00 - 14:00 (Incluye examen)"]
    }
};

/* =========================================
   2. SELECCIÓN DE ELEMENTOS
   ========================================= */
const seccion = document.getElementById("seccion-curso");
const contenido = document.getElementById("contenido-curso");
const triangulo = document.querySelector(".triangulo");
    
const todosLosActivadores = document.querySelectorAll(".cursos, .btn-menu");
const soloIconos = document.querySelectorAll(".cursos");

const contenedorCursos = document.getElementById('CURSOS');
const todosLosCursos = document.querySelectorAll('.cursos');

todosLosCursos.forEach(curso => {
    curso.addEventListener('click', () => {
        // Si el curso ya estaba seleccionado, lo deseleccionamos y arrancamos el carrusel
        if (curso.classList.contains('seleccionado')) {
            curso.classList.remove('seleccionado');
            contenedorCursos.classList.remove('detenido');
        } else {
            // Quitamos la selección a otros, seleccionamos este y detenemos el carrusel
            todosLosCursos.forEach(c => c.classList.remove('seleccionado'));
            curso.classList.add('seleccionado');
            contenedorCursos.classList.add('detenido');
        }
    });
});
/* =========================================
   3. LÓGICA DE CLICS (VISUALIZACIÓN)
   ========================================= */
todosLosActivadores.forEach(elemento => {
    elemento.addEventListener("click", (e) => {
        if(elemento.tagName === 'A') e.preventDefault();

        // 1. Identificar el curso
        const cursoKey = elemento.getAttribute("data-curso");
        const data = dbCursos[cursoKey]; 

        if (!data) return; 

        // 2. Manejo de estado visual (Abrir/Cerrar)
        const estaAbierto = seccion.dataset.abierto === cursoKey;

        if (seccion.classList.contains("activa") && estaAbierto) {
            cerrarSeccion();
            return;
        }

        // Resaltar icono visualmente
        soloIconos.forEach(icon => icon.classList.remove("activo"));
        const iconoCorrespondiente = document.querySelector(`.cursos[data-curso="${cursoKey}"]`);
        if(iconoCorrespondiente) {
            iconoCorrespondiente.classList.add("activo");
        }

        // 3. Actualizar la Variable CSS de color
        contenido.style.setProperty('--color-tema', data.color);

        // 4. Generar Listas
        const listaTemario = data.temario.map(item => `<li>${item}</li>`).join('');
        const listaHorarios = data.horarios.map(item => `<li>${item}</li>`).join('');

        // 5. Lógica de Precios (Online vs Presencial)
        const htmlOnline = data.precio.online 
            ? `<div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 5px 0;">
                 <span style="font-size: 0.9rem; color: #555;">Online:</span>
                 <span class="plan-price" style="font-size: 1.4rem;">${data.precio.online}</span>
               </div>` 
            : '';

        const htmlPresencial = data.precio.presencial 
            ? `<div style="display: flex; justify-content: space-between; align-items: center; padding: 5px 0;">
                 <span style="font-size: 0.9rem; color: #555;">Presencial:</span>
                 <span class="plan-price" style="font-size: 1.4rem;">${data.precio.presencial}</span>
               </div>` 
            : '';

        // 6. INYECTAR HTML (¡ESTO DEBE IR AQUÍ ADENTRO!)
        contenido.innerHTML = `
            <div class="plan-container">
                
                <button class="btn-cerrar-modal" id="btnCerrarCurso">&times;</button>

                <header class="plan-header">
                    <h2>${data.titulo}</h2>
                    <div class="plan-subtitle">
                    <div class="header-divider"></div>
                </header>

                <div class="plan-content">
                    <div class="plan-col plan-left">
                        <h3>Lo que incluye:</h3>
                        <ul>${listaTemario}</ul>
                    </div>
                    
                    <div class="plan-col plan-center">
                        <h3>Horarios:</h3>
                        <ul>${listaHorarios}</ul>
                    </div>
                    
                    <div class="plan-col plan-right">
                        <span style="text-transform:uppercase; font-size:0.8em; color:#666; font-weight:bold;">Inversión Única</span>
                        
                        <div style="margin-top: 10px; margin-bottom: 15px;">
                            ${htmlOnline}
                            ${htmlPresencial}
                        </div>
                        
                        <a href="#app" class="inscription-btn">Inscribirme Ahora</a>
                    </div>
                </div>
            </div>
        `;

        // 7. ACTIVAR BOTÓN DE CERRAR
        // Se agrega el listener justo después de crear el botón
        document.getElementById("btnCerrarCurso").addEventListener("click", cerrarSeccion);

        // 8. Mostrar Sección
        seccion.classList.add("activa");
        seccion.dataset.abierto = cursoKey;

        // 9. Manejo del triángulo
        if (elemento.classList.contains('cursos')) {
            triangulo.style.opacity = '1';
            posicionarTriangulo(elemento);
        } else {
            triangulo.style.opacity = '0'; 
            setTimeout(() => {
                seccion.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    });
});

/* =========================================
   4. FUNCIONES AUXILIARES
   ========================================= */
function cerrarSeccion() {
    seccion.classList.remove("activa");
    seccion.dataset.abierto = "";
    soloIconos.forEach(icon => icon.classList.remove("activo"));
}

function posicionarTriangulo(elementoIcono) {
    requestAnimationFrame(() => {
        const rectIcono = elementoIcono.getBoundingClientRect();
        const rectContainer = seccion.getBoundingClientRect();
        
        const centroIconoX = rectIcono.left + (rectIcono.width / 2);
        const inicioSeccionX = rectContainer.left;
        const posRelativa = centroIconoX - inicioSeccionX;

        triangulo.style.left = (posRelativa - 15) + "px";
    });
}

window.addEventListener('resize', () => {
    const abiertoKey = seccion.dataset.abierto;
    if (abiertoKey) {
        const iconoActivo = document.querySelector(`.cursos[data-curso="${abiertoKey}"]`);
        if (iconoActivo) posicionarTriangulo(iconoActivo);
    }
});

/* =========================================
   5. LÓGICA DEL FORMULARIO (FORMSPREE)
   ========================================= */
const form = document.getElementById("contactForm");
const btnSpinner = document.getElementById("btnSpinner");
const btnText = document.getElementById("btnText");
const submitBtn = document.getElementById("submitBtn");

const formspreeUrl = "https://formspree.io/f/xanwzlzw";

async function handleSubmit(event) {
    event.preventDefault(); 

    btnSpinner.classList.remove("hidden");
    btnText.style.display = "none";
    submitBtn.disabled = true;

    const data = new FormData(event.target);

    try {
        const response = await fetch(formspreeUrl, {
            method: "POST",
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            alert("¡Gracias! Un asesor se pondrá en contacto.");
            form.reset(); 
        } else {
            const errorData = await response.json();
            if (Object.hasOwn(errorData, 'errors')) {
                alert(errorData["errors"].map(error => error["message"]).join(", "));
            } else {
                alert("Ocurrió un error al enviar el formulario.");
            }
        }
    } catch (error) {
        alert("Hubo un problema de conexión. Intenta de nuevo.");
    } finally {
        btnSpinner.classList.add("hidden");
        btnText.style.display = "block";
        submitBtn.disabled = false;
    }
}

// Validación de existencia del formulario
if(form) {
    form.addEventListener("submit", handleSubmit);
}