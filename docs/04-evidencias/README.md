# 🌦️ ClimaCampus

Aplicación web para consultar información del clima en tiempo real de tu ciudad y de cualquier lugar del mundo.

🔗 **Despliegue en vivo:** [Ver aplicación](https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-5/)

---

## 📊 Auditoría de Calidad y Rendimiento (Google Lighthouse)

Se realizó una auditoría utilizando **Google Lighthouse v13.5.0** (simulación móvil en Moto G Power con red 4G lenta) el **10 de diciembre de 2026** para evaluar el rendimiento, la accesibilidad, las buenas prácticas y el SEO del sitio desplegado.

### Resumen de Puntuaciones

| Categoría | Puntuación | Estado |
| :--- | :---: | :---: |
| ⚡ **Performance** (Rendimiento) | **98 / 100** | 🟢 Excelente |
| ♿ **Accessibility** (Accesibilidad) | **95 / 100** | 🟢 Excelente |
| 🛡️ **Best Practices** (Buenas Prácticas) | **100 / 100** | 🟢 Perfecto |
| 🔍 **SEO** | **100 / 100** | 🟢 Perfecto |

### Métricas de Rendimiento (Core Web Vitals)

* **First Contentful Paint (FCP):** `0.8 s`
* **Largest Contentful Paint (LCP):** `2.4 s`
* **Total Blocking Time (TBT):** `0 ms`
* **Speed Index:** `0.8 s`

### Evidencias Visuales

#### 1. Resultados Generales
![Resumen Lighthouse - ClimaCampus](docs/04-evidencias/lighthouse/resumen-lighthouse.png)

#### 2. Detalle de Rendimiento y Métricas
![Performance Lighthouse - ClimaCampus](docs/04-evidencias/lighthouse/performance-lighthouse.png)
![Accessibility Lighthouse - ClimaCampus](docs/04-evidencias/lighthouse/accessibility-lighthouse.png)

### Oportunidades de Mejora Detectadas
Aunque todas las categorías obtuvieron calificaciones sobresalientes (entre 95 y 100), el reporte sugiere dos optimizaciones menores para futuros iteraciones:
1. **Accesibilidad (Contraste):** Ajustar la relación de contraste entre el color de fondo y el texto en algunos elementos para mejorar la legibilidad.
2. **Rendimiento (Caché e Imágenes):** Optimizar la entrega de imágenes (ahorro estimado de ~294 KiB) y políticas de caché eficiente (~284 KiB).

---

## 👥 Equipo de Desarrollo
* **Grupo 5** - Programación IV (UNIAJC)