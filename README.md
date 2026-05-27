# Calendario Dinámico UI - Proyecto PWD

Proyecto de calendario interactivo orientado a la actividad de UI y JavaScript. Esta versión ofrece una interfaz moderna y dinámica para visualizar los días del mes, navegar entre meses y resaltar hitos importantes.

## 📌 Descripción del Proyecto
El calendario renderiza cada mes de forma automática usando JavaScript. La aplicación incluye:
- Navegación con botones para mes anterior y mes siguiente.
- Día actual destacado visualmente.
- Eventos / hitos marcados dentro del calendario.
- Panel de hitos del mes con lista de tareas o fechas importantes.
- Datos de hitos opcionales cargados desde `hitos.json`.

## ✨ Funcionalidades principales
- Cálculo dinámico de días de cada mes.
- Lógica de año bisiesto correctamente implementada.
- Diseño responsive con CSS Grid para dispositivos móviles.
- Interfaz más limpia y profesional con estilos modernos.
- Fallback de eventos local cuando no se puede cargar `hitos.json`.

## 📁 Estructura del Proyecto
calendario/
├── index.html      # Página principal del calendario
├── styles.css      # Estilos y diseño responsive
├── script.js       # Lógica del calendario y eventos dinámicos
├── hitos.json      # Base de datos de eventos opcional
├── LICENSE         # Licencia MIT
├── README.md       # Documentación del proyecto
└── .gitignore      # Archivos ignorados por Git

## 🚀 Cómo ejecutar
1. Abre el archivo `calendario/index.html` en un navegador web moderno.
2. Para un entorno local más estable, usa Live Server o un servidor local como:
   ```bash
   python -m http.server
   ```

> No requiere instalación de dependencias.

## 🛠️ Tecnologías usadas
- HTML5
- CSS3
- JavaScript (ES6+)

## 🧠 Notas importantes
- Los meses en JavaScript están indexados desde 0 (`Enero = 0`, `Diciembre = 11`).
- Un año es bisiesto si es divisible por 4, no divisible por 100 salvo que también sea divisible por 400.
- La interfaz usa CSS Grid para mantener celdas cuadradas y responsive.

## 👤 Autor
Owen Olea

## 📄 Licencia
Licencia MIT.