# 👨‍💻 Guía para Desarrolladores - Accesibilidad & Responsive

Este documento es para desarrolladores que mantengan o extiendan este proyecto.

---

## 🎯 Principios Clave

### 1. **Nunca Sacrifiques Accesibilidad por Estética**

- Si algo es bonito pero inaccesible, **no es bonito**
- Siempre test con teclado y screen reader

### 2. **Responsive Primero**

- Usa `clamp()` para tamaños, no media queries hardcodeadas
- Mobile-first: diseña para móvil primero, luego desktop

### 3. **Semántica HTML**

```jsx
// ❌ Mal
<div className="menu">
  <div>Título</div>
</div>

// ✅ Bien
<section aria-label="Menú">
  <h2>Título</h2>
</section>
```

---

## 📐 Patrones de Tamaño de Fuente

### Standard `clamp()` Pattern

```css
/* Para títulos grandes (32-40px) */
font-size: clamp(24px, 6vw, 40px);

/* Para texto regular (16-19px) */
font-size: clamp(16px, 3vw, 19px);

/* Para subtítulos (12-15px) */
font-size: clamp(12px, 2.6vw, 15px);

/* Para pequeños detalles (11-13px) */
font-size: clamp(11px, 2.4vw, 13px);
```

### Cálculo de Valores vw

```
vw = (MAX - MIN) / (MAX_VIEWPORT - MIN_VIEWPORT)

Ejemplo: Title (24px min en 320px, 40px max en 1920px)
vw = (40 - 24) / (1920 - 320) = 16 / 1600 = 0.01 = 1vw por 100px

Para 6vw ≈ 6% del ancho = escala proporcional perfecta
```

---

## ♿ Checklist ARIA para Nuevos Componentes

Cuando agregues un nuevo componente, verifica:

### Roles

- [ ] Elemento contenedor tiene `role="main"` o `role="region"`
- [ ] Listas tienen `role="list"` en padre
- [ ] Items de lista tienen `role="listitem"`
- [ ] Encabezados tienen `role="heading"` con `aria-level`

### Labels

- [ ] Contenedores complejos tienen `aria-label`
- [ ] Imágenes tienen `alt` text descriptivo
- [ ] Iconos decorativos tienen `aria-hidden="true"`

### Navegación

- [ ] Todos los elementos interactivos son accesibles por teclado
- [ ] Focus visible claro
- [ ] Tab order lógico

### Ejemplos

```jsx
// Sección nueva
<section className="menu-seccion"
         aria-label="Sección de Bebidas">
  <h2>Bebidas</h2>
  <div role="list">
    {items.map(item => (
      <div key={item.id}
           role="listitem"
           aria-label={`${item.name} - $${item.price}`}>
        {item.name} - ${item.price}
      </div>
    ))}
  </div>
</section>

// Elemento decorativo
<span className="decorative-dot" aria-hidden="true"></span>

// Imagen
<img src="logo.svg"
     alt="Logo de Brother's Grill - Griller Boy"
     className="menu-logo" />
```

---

## 🔍 Testing Checklist

### Antes de mergear código:

#### 1. Visual

- [ ] Se ve bien en mobile (375px), tablet (768px), desktop (1920px)
- [ ] Tamaños usan `clamp()`, no valores fijos
- [ ] Focus visible claro (outline)

#### 2. Teclado

```bash
# Test navigation
Tab → recorrer todos los elementos
Shift+Tab → ir atrás
Enter → activar elementos
Escape → cerrar diálogos
```

#### 3. Screen Reader (NVDA / JAWS)

```bash
# Debe anunciar:
- Nombre de la página ✓
- Secciones principales ✓
- Elementos del menú con precio ✓
- Botones/enlaces con propósito claro ✓
```

#### 4. Chrome Lighthouse

```bash
# Ejecutar:
DevTools → Lighthouse → Accessibility
# Meta: Score 90+/100
```

#### 5. Preferencias de Usuario

```bash
# Verificar en DevTools → Rendering:
- prefers-reduced-motion: reduce
- prefers-contrast: more
- prefers-color-scheme: dark
```

---

## 🛠️ Actualizar Estilos Accesibles

### Agregar Nueva Fuente

```css
/* ❌ Mal - Sin fallback */
font-family: "NuevaFuente";

/* ✅ Bien - Con fallback accesible */
font-family: "NuevaFuente", "Arial", sans-serif;
```

### Agregar Colores

```css
/* ❌ Mal - Solo color */
.precio {
  color: #ffc107;
}

/* ✅ Bien - Color + otro indicador */
.precio {
  color: #ffc107;
  font-weight: bold;
  text-decoration: underline;
}
```

### Agregar Animaciones

```css
/* ❌ Mal - Sin respetar preferencias */
.item:hover {
  animation: spin 1s infinite;
}

/* ✅ Bien - Respeta preferencias */
@media (prefers-reduced-motion: no-preference) {
  .item:hover {
    animation: spin 1s infinite;
  }
}
```

---

## 📱 Responsive Sin Media Queries

### Antes (Antiguo - ❌)

```css
.title {
  font-size: 32px;
}

@media (max-width: 768px) {
  .title {
    font-size: 26px;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 20px;
  }
}
```

### Después (Moderno - ✅)

```css
.title {
  font-size: clamp(20px, 5vw, 32px);
  /* Ya es responsive en TODO dispositivo */
}
```

---

## 🎨 Paleta de Colores Accesibles

**Colores usados:**

- Fondo: `#1f1f1f` (casi negro)
- Texto: `#ffffff` (blanco puro)
- Acento: `#ffc107` (amarillo)

**Contraste:**

- Blanco sobre negro: **20:1** ✅ WCAG AAA
- Amarillo sobre negro: **19.56:1** ✅ WCAG AAA

**Verificar contraste:**

```
WebAIM Contrast Checker:
https://webaim.org/resources/contrastchecker/
```

---

## 🚨 Errores Comunes a Evitar

### ❌ No hacer:

```jsx
// 1. Ignorar accesibilidad
<div onClick={handleClick}>Click me</div>

// 2. Imágenes sin alt
<img src="logo.png" />

// 3. Solo depender de color
<span style={{ color: 'red' }}>Importante</span>

// 4. Encabezados fuera de orden
<h1>Menú</h1>
<h3>Alitas</h3>  {/* Debería ser h2 */}

// 5. Div para todo
<div className="button" onClick={...}>Clickable</div>

// 6. Animaciones sin respetar preferencias
@keyframes spin { ... }  /* Sin @media */
```

### ✅ Hacer:

```jsx
// 1. Usar elementos semánticos
<button onClick={handleClick}>Click me</button>

// 2. Siempre alt text
<img src="logo.png" alt="Logo de Brother's Grill" />

// 3. Múltiples indicadores
<span style={{ color: 'red', fontWeight: 'bold' }}>
  ⚠ Importante
</span>

// 4. Encabezados en orden
<h1>Menú</h1>
<h2>Alitas</h2>  {/* Correcto */}

// 5. Elementos semánticos
<button>Clickable</button>

// 6. Respetar preferencias
@media (prefers-reduced-motion: no-preference) {
  @keyframes spin { ... }
}
```

---

## 🔗 Enlaces Útiles para Desarrolladores

### Documentación Oficial

- [MDN - Accessibility](https://developer.mozilla.org/es/docs/Learn/Accessibility)
- [WCAG 2.1 Criteria](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [HTML Spec - Semantics](https://html.spec.whatwg.org/multipage/semantics.html)

### Herramientas Online

- [Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Color Blindness Simulator](https://www.color-blindness.com/coblis-color-blindness-simulator/)
- [WAVE Tool](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)

### Validadores

- [WAVE Browser Extension](https://wave.webaim.org/extension/)
- [Accessibility Insights](https://accessibilityinsights.io/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

---

## 🧑‍🎓 Recursos de Aprendizaje

### Video Tutoriales

- [Web Accessibility by Google - YouTube](https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9Xc-RgEzwLvePng7V)
- [A11ycasts - Google Chrome](https://www.youtube.com/playlist?list=PLNYkxOF6rcICZzOhOV2kVswNixEo2Xm-V)

### Libros

- "A Web for Everyone" - Sarah Horton & Whitney Quesenbery
- "Inclusive Components" - Heydon Pickering

### Comunidades

- [A11y Project](https://www.a11yproject.com/)
- [WebAIM](https://webaim.org/)
- [Inclusive Components](https://inclusive-components.design/)

---

## 📋 Plantilla para Pull Request

```markdown
## Cambios

- [ ] Responsive con clamp()
- [ ] Sem√°ntica HTML correcta
- [ ] Etiquetas ARIA agregadas
- [ ] Testing con teclado realizado
- [ ] Lighthouse 90+/100
- [ ] Sin breakpoints hardcodeados

## Testing

- [ ] Desktop (1920px)
- [ ] Tablet (768px)
- [ ] Mobile (375px)
- [ ] Screen reader (NVDA/JAWS)
- [ ] Navegación solo teclado
- [ ] prefers-reduced-motion
- [ ] prefers-contrast

## ♿ Accesibilidad

- [ ] Todos los roles ARIA presentes
- [ ] Alt texts descriptivos
- [ ] Focus visible claro
- [ ] Sin dependencia de solo color
```

---

**¡Recuerda: La accesibilidad no es una feature, es un derecho fundamental!** 🌍♿✨
