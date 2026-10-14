# ♿ Accesibilidad del Menú Digital - Brother's Grill

Este documento describe las características de accesibilidad implementadas en el menú digital de Brother's Grill.

## 🎯 Estándares de Accesibilidad

Este proyecto cumple con:

- **WCAG 2.1** (Web Content Accessibility Guidelines) - Nivel AA
- **Sección 508** de la Ley de Estadounidenses con Discapacidades
- **ARIA** (Accessible Rich Internet Applications)

---

## 📱 Características Implementadas

### 1. **Tamaños de Fuente Responsive**

- Usan `clamp()` para escalar automáticamente según el dispositivo
- Mínimo y máximo controlado para legibilidad óptima
- Función `prefers-contrast: more` para mejorar contraste

**Ejemplo:**

```css
font-size: clamp(24px, 6vw, 40px); /* Título: 24px-40px */
font-size: clamp(16px, 3vw, 19px); /* Texto: 16px-19px */
```

### 2. **Navegación por Teclado**

- ✅ Skip link: "Saltar al contenido principal"
- ✅ Focus visible en todos los elementos interactivos
- ✅ Outline en amarillo (#ffc107) con offset para claridad

```css
button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 3px solid #ffc107;
  outline-offset: 2px;
}
```

### 3. **Etiquetas ARIA (Accessible Rich Internet Applications)**

**En componentes:**

- `role="main"` - Contenedor principal
- `role="banner"` - Encabezado/logo
- `role="navigation"` - Secciones del menú
- `role="region"` - Códigos QR
- `role="contentinfo"` - Footer
- `role="list"` y `role="listitem"` - Elementos del menú
- `role="heading"` - Subtítulos

**Labels ARIA:**

```jsx
<div role="main" aria-label="Menú principal">
<section aria-label="Sección Entrada">
<div role="listitem" aria-label="Alitas Picantes - $12.99">
```

### 4. **Modo de Movimiento Reducido**

Para usuarios sensibles al movimiento:

```css
@media (prefers-reduced-motion: reduce) {
  /* Elimina rotaciones y transformaciones */
  .item-sub span {
    transform: none;
  }
  .item-group {
    transform: none;
  }
}
```

### 5. **Contraste Mejorado**

Detecta preferencias de alto contraste:

```css
@media (prefers-contrast: more) {
  /* Mayor opacidad, colores más vibrantes */
  .item-sub,
  .menu-sub {
    opacity: 1;
  }
}
```

### 6. **Modo Claro/Oscuro**

Respeta las preferencias del usuario:

```css
@media (prefers-color-scheme: dark) {
  .menu-padre {
    background-color: #0a0a0a;
  }
}
```

### 7. **Scroll Suave Accesible**

Solo activo si el usuario NO tiene reducción de movimiento:

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

### 8. **Mejoras de Legibilidad**

- **Line-height aumentado**: `1.5` a `1.6` para mejor espaciado
- **Precio destacado**: Subrayado y bold para usuarios con daltonismo
- **Espaciado suficiente**: `margin-bottom: 32px` entre secciones
- **Selección mejorada**: Contraste claro al seleccionar texto

### 9. **Atributos Meta**

```html
<meta name="description" content="..." />
<meta name="theme-color" content="#1f1f1f" />
<html lang="es"></html>
```

### 10. **Fallback de Fuentes**

Si "Patrick Hand" no carga, usa sans-serif segura:

```css
font-family: "Patrick Hand", "Arial", "Helvetica", sans-serif;
```

---

## 🧪 Cómo Probar la Accesibilidad

### Con Browser DevTools (Chrome/Firefox)

1. **DevTools** → **Lighthouse** → **Accessibility**
2. Ejecutar auditoría

### Validar ARIA

- [WAVE Browser Extension](https://wave.webaim.org/extension/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [NVDA Screen Reader](https://www.nvaccess.org/) (gratuito)

### Simular Discapacidades

**Chrome DevTools:**

1. Render → Emulate CSS media feature `prefers-reduced-motion`
2. Render → Emulate CSS media feature `prefers-contrast`
3. Render → Emulate CSS media feature `prefers-color-scheme`

**Firefox:**

1. about:config → `ui.prefersReducedMotion` = 1

### Navegación solo con Teclado

- Presionar **Tab** para navegar
- **Shift + Tab** para ir atrás
- **Enter** para activar

---

## 📊 Checklist de Accesibilidad

- ✅ Contraste de texto ≥ 4.5:1 (normal) o 3:1 (grande)
- ✅ Tamaño mínimo de fuente: 12px en desktop
- ✅ Focus visible clara en todos los elementos
- ✅ Navegación completa por teclado
- ✅ Imágenes con alt text descriptivo
- ✅ Estructura HTML semántica
- ✅ Respeta `prefers-reduced-motion`
- ✅ Respeta `prefers-contrast`
- ✅ Respeta `prefers-color-scheme`
- ✅ Etiquetas ARIA apropiadas
- ✅ Idioma especificado (`lang="es"`)

---

## 🔍 Recursos de Accesibilidad

### Documentación

- [MDN - Web Accessibility](https://developer.mozilla.org/es/docs/Learn/Accessibility)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

### Herramientas

- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Accessibility Insights](https://accessibilityinsights.io/)
- [Color Blindness Simulator](https://www.color-blindness.com/coblis-color-blindness-simulator/)

### Mejores Prácticas

- [A11y Project](https://www.a11yproject.com/)
- [Inclusive Components](https://inclusive-components.design/)
- [24 Accessibility](https://www.24a11y.com/)

---

## 👥 Discapacidades Consideradas

| Discapacidad           | Características Implementadas          |
| ---------------------- | -------------------------------------- |
| **Baja visión**        | Contraste mejorado, tamaños escalables |
| **Daltonismo**         | Precios subrayados, no solo color      |
| **Ceguera**            | Screen reader compatible, ARIA labels  |
| **Sordera**            | Captions en QR (en futuro)             |
| **Movilidad reducida** | Navegación por teclado completa        |
| **Epilepsia/Vértigo**  | Reduce movimiento en animaciones       |
| **Dislexia**           | Patrick Hand (fuente legible)          |
| **TDAH**               | Estructura clara, sin distracciones    |

---

## 🚀 Mejoras Futuras

- [ ] Agregar descripción audio para elementos complejos
- [ ] Implementar zoom visual para ingredientes alergénicos
- [ ] Agregar textura/patrón en precios (no solo color)
- [ ] QR con descripción texto alternativa
- [ ] Test con usuarios reales con discapacidades
- [ ] Certificación VPAT (Voluntary Product Accessibility Template)

---

**Última actualización:** 16 de enero de 2026  
**Mantener:** Revisa esta checklist regularmente y actualiza con cada cambio en el diseño.
