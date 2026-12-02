# Sistema de Diseño — MurciaGram

Este documento es la **fuente de verdad visual** para el desarrollo de **MurciaGram** (Consejería de Turismo · Región de Murcia), incluyendo la galería principal y las vistas de registro, autenticación, perfil e historial de accesos.

Todos los tokens definidos aquí extienden directamente las variables y estilos existentes en [`css/styles.css`](css/styles.css) y están pensados para traducirse 1:1 a propiedades personalizadas CSS (`:root`).

---

## 1. Paleta de colores

La identidad visual se fundamenta en el **Rojo Carmesí institucional (Pantone 202 C)** y el **Dorado heráldico** de la Región de Murcia, combinados con neutros cálidos de alto contraste.

### 1.1 Colores principales y secundarios (marca)

| Token CSS | Nombre / Uso | Hex | RGB | Notas de uso |
| :--- | :--- | :--- | :--- | :--- |
| `--carm-rojo` | Rojo Carmesí (Principal) | `#8C1D30` | `rgb(140, 29, 48)` | Fondo de cabecera, botones primarios, enlaces activos, iconos y badges destacados |
| `--carm-rojo-oscuro` | Rojo Carmesí Oscuro | `#691423` | `rgb(105, 20, 35)` | Hover de botones primarios, títulos de tarjetas y encabezados de formularios |
| `--carm-rojo-activo` | Rojo Carmesí Activo | `#530F1B` | `rgb(83, 15, 27)` | Estado `:active` (pulsado) de botones primarios |
| `--carm-rojo-suave` | Carmesí Suave | `#FDF2F4` | `rgb(253, 242, 244)` | Fondo de badges, tarjetas marcadas como favoritas y resaltado suave de ítems activos |
| `--carm-rojo-suave-activo` | Carmesí Suave Activo | `#F9DCE1` | `rgb(249, 220, 225)` | Estado `:active` (pulsado) de botones secundarios y fantasma |
| `--carm-oro` | Dorado Heráldico (Secundario) | `#C5A059` | `rgb(197, 160, 89)` | Borde inferior de cabecera (`4px`), borde superior del pie (`3px`), indicadores de foco y acentos |
| `--carm-oro-oscuro` | Dorado Oscuro | `#9E7B36` | `rgb(158, 123, 54)` | Texto o icono sobre fondos claros cuando se requiere contraste AA con dorado |

### 1.2 Colores de fondo, superficie y texto

| Token CSS | Nombre / Uso | Hex | RGB | Notas de uso |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-page` | Fondo de página | `#F7F5F5` | `rgb(247, 245, 245)` | Fondo base del `<body>`, pills inactivas y filas alternas suaves |
| `--bg-card` | Superficie principal | `#FFFFFF` | `rgb(255, 255, 255)` | Tarjetas de galería, tarjetas de login/registro, sidebar, inputs y desplegables |
| `--bg-surface-subtle` | Superficie secundaria | `#FBF9FA` | `rgb(251, 249, 250)` | Cabeceras de tabla de historial, campos de solo lectura y bloques informativos |
| `--bg-disabled` | Fondo deshabilitado | `#F2EFF0` | `rgb(242, 239, 240)` | Fondo de campos de formulario en estado `:disabled` |
| `--bg-footer` | Fondo de pie de página | `#2B2123` | `rgb(43, 33, 35)` | Fondo exclusivo de `.site-footer` |
| `--bg-media-fallback` | Fondo de media | `#1A1A1A` | `rgb(26, 26, 26)` | Fondo de `.card-media` mientras cargan las fotografías |
| `--text-main` | Texto principal | `#222222` | `rgb(34, 34, 34)` | Texto de lectura general, valores de inputs y etiquetas (`contraste > 14:1` sobre blanco) |
| `--text-muted` | Texto secundario / ayuda | `#595959` | `rgb(89, 89, 89)` | Subtítulos, textos de ayuda, placeholders y metadatos (`contraste 7:1` sobre blanco) |
| `--text-on-brand` | Texto sobre carmesí | `#FFFFFF` | `rgb(255, 255, 255)` | Texto e iconos sobre `--carm-rojo` y `--carm-rojo-oscuro` |
| `--text-on-footer` | Texto sobre pie oscuro | `#EFEFEF` | `rgb(239, 239, 239)` | Texto en `.site-footer` |
| `--border-subtle` | Borde estándar | `#E3DCDF` | `rgb(227, 220, 223)` | Bordes de tarjetas, separadores, inputs en reposo y divisores |
| `--border-strong` | Borde enfatizado | `#C7B8BD` | `rgb(199, 184, 189)` | Borde de inputs al pasar el ratón (hover) |

### 1.3 Colores semánticos (feedback y estados)

Para evitar confusiones entre el color de marca (`#8C1D30`) y los errores de validación de formularios, los estados semánticos usan tonos diferenciados:

| Estado | Token CSS | Hex | RGB | Uso |
| :--- | :--- | :--- | :--- | :--- |
| **Éxito** | `--color-success` | `#1F6E43` | `rgb(31, 110, 67)` | Texto e icono de confirmación (registro completado, perfil guardado) |
| **Éxito (fondo)** | `--color-success-bg` | `#ECF7F0` | `rgb(236, 247, 240)` | Fondo de alerta o badge de éxito |
| **Éxito (borde)** | `--color-success-border` | `#B7E1C7` | `rgb(183, 225, 199)` | Borde de alerta o input validado |
| **Error** | `--color-error` | `#B3261E` | `rgb(179, 38, 30)` | Mensajes de error, borde de input inválido y botón de acción destructiva |
| **Error (fondo)** | `--color-error-bg` | `#FCEEEE` | `rgb(252, 238, 238)` | Fondo de alerta de error (ej. credenciales incorrectas) |
| **Error (borde)** | `--color-error-border` | `#F1B8B5` | `rgb(241, 184, 181)` | Borde de contenedor de error |
| **Advertencia** | `--color-warning` | `#9A6700` | `rgb(154, 103, 0)` | Avisos de seguridad, sesión próxima a expirar o datos incompletos |
| **Advertencia (fondo)** | `--color-warning-bg` | `#FEF6E6` | `rgb(254, 246, 230)` | Fondo de aviso |
| **Advertencia (borde)** | `--color-warning-border` | `#F3D89B` | `rgb(243, 216, 155)` | Borde de aviso |
| **Información** | `--color-info` | `#2B5B84` | `rgb(43, 91, 132)` | Mensajes informativos neutros (ej. correo de recuperación enviado) |
| **Información (fondo)** | `--color-info-bg` | `#EEF4FA` | `rgb(238, 244, 250)` | Fondo de banner informativo |
| **Información (borde)** | `--color-info-border` | `#BFD3E6` | `rgb(191, 211, 230)` | Borde de banner informativo |

### 1.4 Transparencias y degradados

- `--bg-icon-overlay: rgba(255, 255, 255, 0.92)` (`rgb(255 255 255 / 92%)`): Fondo de `.btn-icon` sobre imágenes.
- `--bg-user-btn: rgba(255, 255, 255, 0.14)`: Fondo del botón de usuario en cabecera en estado invitado.
- `--border-user-btn: rgba(255, 255, 255, 0.65)`: Borde del botón de usuario en cabecera en estado invitado.
- `--bg-overlay-gradient: linear-gradient(to top, rgba(20, 5, 8, 0.85) 0%, rgba(20, 5, 8, 0.25) 60%, transparent 100%)`: Velo oscuro sobre fotografías de tarjetas.
- `--text-shadow-overlay: 0 1px 3px rgba(0, 0, 0, 0.7)`: Sombra legible del texto sobre tarjetas.
- `--focus-ring-rojo: rgba(140, 29, 48, 0.18)`: Halo suave de foco en inputs sobre fondo claro.
- `--focus-ring-error: rgba(179, 38, 30, 0.18)`: Halo de foco en inputs con error.

---

## 2. Tipografías, pesos y jerarquía de textos

### 2.1 Familias tipográficas y pesos

- `--font-sans: "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;` (pila nativa existente en `body`, carga instantánea sin FOUT).
- `--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;` (para UID de usuario o marcas técnicas puntuales si se muestran en perfil).
- **Pesos permitidos**:
  - `--fw-regular: 400` (cuerpo, descripciones, inputs, placeholders)
  - `--fw-medium: 500` (etiquetas secundarias, celdas de tabla)
  - `--fw-semibold: 600` (enlaces de navegación, labels de formulario, botones)
  - `--fw-bold: 700` (títulos principales, badges, encabezados de tarjeta y alertas)

### 2.2 Escala y jerarquía tipográfica (`1rem = 16px`)

| Nivel / Rol | Variable tamaño | `rem` | `px` | Peso | `line-height` | `letter-spacing` | Color por defecto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Título de vista Auth (`h1`)** | `--fs-page-title` | `1.625rem` | `26px` | `700` | `1.2` | `-0.02em` | `--carm-rojo-oscuro` |
| **Marca en cabecera (`.brand h1`)** | `--fs-brand` | `1.4rem` | `22.4px` | `700` | `1.1` | `-0.02em` | `--text-on-brand` |
| **Título de sección (`h2` perfil)** | `--fs-section-title` | `1.2rem` | `19.2px` | `700` | `1.3` | `-0.01em` | `--carm-rojo-oscuro` |
| **Título de tarjeta (`.card-footer h2`)** | `--fs-card-title` | `1.05rem` | `16.8px` | `700` | `1.3` | `0` | `--carm-rojo-oscuro` |
| **Cuerpo e inputs (`body`, `input`)** | `--fs-body` | `1rem` | `16px` | `400` | `1.5` | `0` | `--text-main` |
| **Subtítulos / descripción formulario** | `--fs-subtitle` | `0.95rem` | `15.2px` | `400` | `1.5` | `0` | `--text-muted` |
| **Encabezado sidebar (`.sidebar h2`)** | `--fs-overline` | `0.95rem` | `15.2px` | `700` | `1.3` | `0.05em` | `--carm-rojo` (`uppercase`) |
| **Navegación y botones** | `--fs-control` | `0.9rem` | `14.4px` | `600` | `1.25` | `0.01em` | Según variante |
| **Etiquetas de formulario (`label`)** | `--fs-label` | `0.875rem` | `14px` | `600` | `1.35` | `0` | `--text-main` |
| **Texto secundario / tabla / footer** | `--fs-sm` | `0.85rem` | `13.6px` | `400` | `1.45` | `0` | `--text-muted` |
| **Texto de ayuda y error (`helper`)** | `--fs-helper` | `0.8rem` | `12.8px` | `400` / `500` | `1.4` | `0` | `--text-muted` / `--color-error` |
| **Subtítulo marca (`.brand p`)** | `--fs-brand-sub` | `0.78rem` | `12.48px` | `400` | `1.3` | `0` | `--text-on-brand` (`opacity: 0.9`) |
| **Badge / Pill de estado** | `--fs-badge` | `0.72rem` | `11.52px` | `700` | `1.2` | `0.03em` | `--carm-rojo` (`uppercase`) |

**Reglas específicas de formularios**:
- **Placeholders**: Mismo tamaño que el input (`1rem` / `16px`, evita zoom automático en iOS), color `--text-muted` (`#595959`) con `opacity: 0.75`. Nunca sustituyen a `<label>`.
- **Labels obligatorios**: Pueden incluir indicador `*` en `--carm-rojo` con `aria-hidden="true"` y atributo `required` en el campo.
- **Textos de ayuda y error**: Colocados inmediatamente debajo del campo con `margin-top: var(--space-1)` (`0.25rem` / `4px`), vinculados mediante `aria-describedby`.

---

## 3. Sistema de tamaños, márgenes y espaciados

### 3.1 Escala de espaciado base (`4px`)

| Token CSS | `rem` | `px` | Uso habitual |
| :--- | :--- | :--- | :--- |
| `--space-1` | `0.25rem` | `4px` | Separación mínima icono-texto, margen de ayuda debajo de inputs |
| `--space-2` | `0.5rem` | `8px` | Gap entre elementos compactos, margen entre `label` e `input` |
| `--space-3` | `0.75rem` | `12px` | Gap en `.brand`, separación interna entre campos relacionados |
| `--space-4` | `1rem` | `16px` | Padding base móvil (`1rem 1.25rem`), gap estándar entre campos de formulario |
| `--space-5` | `1.25rem` | `20px` | Padding horizontal móvil/tablet, gap de galería en tablet |
| `--space-6` | `1.5rem` | `24px` | Gap de galería en móvil/escritorio, padding interno de tarjetas de auth en móvil |
| `--space-8` | `2rem` | `32px` | Padding de `.gallery` y `.site-header` (horizontal) en escritorio, padding tarjeta auth en escritorio |
| `--space-10` | `2.5rem` | `40px` | Margen vertical de sección en vistas de autenticación |
| `--space-12` | `3rem` | `48px` | Separación máxima entre bloques principales |

### 3.2 Dimensiones estructurales y de layout

| Token CSS | Valor | Uso |
| :--- | :--- | :--- |
| `--sidebar-width` | `260px` | Ancho fijo del `<aside class="sidebar">` en escritorio (`> 800px`) |
| `--logo-height` | `48px` (`3rem`) | Altura del logotipo institucional en `.site-header` |
| `--card-min-width` | `280px` | Base `flex: 1 1 280px` de `.card` en galería |
| `--card-max-width` | `420px` | Límite `max-width` de `.card` en galería |
| `--auth-container-max` | `440px` | Ancho máximo de tarjetas centradas de Login y Registro |
| `--profile-container-max` | `920px` | Ancho máximo del contenedor de Perfil e Historial de accesos |
| `--control-height` | `44px` (`2.75rem`) | Altura mínima táctil para inputs, selects y botones estándar (WCAG 2.5.5) |
| `--icon-btn-size` | `40px` (`2.5rem`) | Tamaño de `.btn-icon` y botón circular de usuario en cabecera |

---

## 4. Bordes, radios de esquina y sombras

### 4.1 Bordes

| Uso | Token / Regla |
| :--- | :--- |
| Tarjetas, contenedores auth, tablas, inputs | `1px solid var(--border-subtle)` (`#E3DCDF`) |
| Estado hover en inputs / selects | `1px solid var(--border-strong)` (`#C7B8BD`) |
| Tarjeta seleccionada / favorita / activa | `2px solid var(--carm-oro)` (`#C5A059`) |
| Input en foco o error | `1px solid var(--carm-rojo)` / `1px solid var(--color-error)` + anillo `box-shadow` de `3px` |
| Acento superior/inferior institucional | Cabecera: `border-bottom: 4px solid var(--carm-oro)` · Pie: `border-top: 3px solid var(--carm-oro)` |

### 4.2 Radios de esquina

| Token CSS | Valor | Elementos aplicados |
| :--- | :--- | :--- |
| `--radius-sm` | `6px` (`0.375rem`) | Checkboxes personalizados, alertas pequeñas, botones de acción en tabla |
| `--radius-md` | `8px` (`0.5rem`) | Inputs, selects, botones rectangulares, enlaces de `.sidebar` en escritorio, menú desplegable |
| `--radius-card` | `14px` (`0.875rem`) | `.card` de galería, tarjetas de login/registro y paneles de perfil |
| `--radius-pill` | `999px` | `.badge`, pills de filtros móviles, botón píldora de usuario autenticado |
| `--radius-circle` | `50%` | `.btn-icon`, avatar circular con iniciales en cabecera |

### 4.3 Sombras y curvas de animación

| Token CSS | Valor | Uso |
| :--- | :--- | :--- |
| `--shadow-card` | `0 4px 14px rgba(140, 29, 48, 0.08)` | Reposo de `.card`, paneles de auth y perfil |
| `--shadow-hover` | `0 14px 28px rgba(140, 29, 48, 0.20)` | Hover/focus-within en `.card` |
| `--shadow-checked` | `0 10px 24px rgba(140, 29, 48, 0.22)` | Tarjeta marcada como favorita |
| `--shadow-icon` | `0 2px 8px rgba(0, 0, 0, 0.25)` | `.btn-icon` y botón de usuario sobre cabecera |
| `--shadow-dropdown` | `0 10px 25px rgba(34, 34, 34, 0.16)` | Menú desplegable de usuario en la esquina superior derecha |
| `--ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Todas las microinteracciones (`0.2s`–`0.38s`) |

---

## 5. Estilos específicos de botones y campos de formulario

### 5.1 Botones

Todos los botones comparten: `min-height: var(--control-height)` (`44px`), `padding: 0.625rem 1.25rem`, `border-radius: var(--radius-md)` (`8px`), `font-size: var(--fs-control)` (`0.9rem`), `font-weight: 600`, `display: inline-flex`, `align-items: center`, `justify-content: center`, `gap: var(--space-2)` (`0.5rem`), `cursor: pointer`, y transición `0.25s var(--ease-smooth)`.

| Variante | Fondo | Texto | Borde | Uso |
| :--- | :--- | :--- | :--- | :--- |
| **Primario (`.btn-primary`)** | `--carm-rojo` (`#8C1D30`) | `--text-on-brand` (`#FFFFFF`) | `1px solid transparent` | Enviar login, crear cuenta, guardar cambios de perfil |
| **Secundario (`.btn-secondary`)** | `--bg-card` (`#FFFFFF`) | `--carm-rojo` (`#8C1D30`) | `1px solid var(--carm-rojo)` | Cancelar, volver a galería, acciones alternativas |
| **Acento / Dorado (`.btn-accent`)** | `--carm-oro` (`#C5A059`) | `#222222` | `1px solid transparent` | CTA secundario destacado sobre fondos oscuros/carmesí |
| **Fantasma / Texto (`.btn-ghost`)** | `transparent` | `--carm-rojo` (`#8C1D30`) | `1px solid transparent` | "¿Olvidaste tu contraseña?", enlaces tipo botón |
| **Peligro (`.btn-danger`)** | `--color-error-bg` (`#FCEEEE`) | `--color-error` (`#B3261E`) | `1px solid var(--color-error-border)` | Cerrar sesión en perfil o acciones destructivas |
| **Icono / Usuario en Header (`.btn-user`)** | `rgba(255, 255, 255, 0.14)` (invitado) / `--bg-card` (avatar) | `--text-on-brand` / `--carm-rojo` | `1.5px solid rgba(255, 255, 255, 0.65)` (autenticado: `--carm-oro`) | Acceso rápido en esquina superior derecha (`40px` altura mínima, `radius-pill` o `50%`) |

### 5.2 Campos de formulario (Inputs, Selects y Checkboxes)

- **Input de texto / email / password / tel / select (`.form-control`)**:
  - `width: 100%`
  - `min-height: var(--control-height)` (`44px`)
  - `padding: 0.625rem 0.875rem` (`10px 14px`) — en campos con botón interno (ej. ojo de contraseña), `padding-right: 2.75rem` (`44px`)
  - `background-color: var(--bg-card)` (`#FFFFFF`)
  - `color: var(--text-main)` (`#222222`)
  - `font-family: var(--font-sans)`
  - `font-size: var(--fs-body)` (`1rem` / `16px`)
  - `border: 1px solid var(--border-subtle)` (`#E3DCDF`)
  - `border-radius: var(--radius-md)` (`8px`)
  - `transition: border-color 0.2s var(--ease-smooth), box-shadow 0.2s var(--ease-smooth), background-color 0.2s var(--ease-smooth)`
- **Grupo de campo (`.form-field`)**:
  - `display: flex; flex-direction: column; gap: 0.375rem;` (`6px` entre `<label>`, `<input>` y `.field-feedback`)
- **Checkbox / Toggle (`.form-check`)**:
  - Caja visual de `20px × 20px`, `border-radius: var(--radius-sm)` (`6px`), `border: 1.5px solid var(--border-strong)`, área clicable expandida con `<label>` de al menos `44px` de alto en dispositivos táctiles; marcado con fondo `--carm-rojo` y check blanco.

---

## 6. Definición visual de todos los estados

### 6.1 Estados de botones

| Estado | `.btn-primary` | `.btn-secondary` | `.btn-danger` | `.btn-user` (cabecera) |
| :--- | :--- | :--- | :--- | :--- |
| **Normal** | Fondo `#8C1D30`, texto `#FFFFFF` | Fondo `#FFFFFF`, texto `#8C1D30`, borde `#8C1D30` | Fondo `#FCEEEE`, texto `#B3261E`, borde `#F1B8B5` | Fondo `rgba(255,255,255,0.14)`, texto `#FFFFFF`, borde `rgba(255,255,255,0.65)` |
| **Hover** | Fondo `#691423`, elevación `translateY(-1px)` | Fondo `#FDF2F4`, borde `#691423`, texto `#691423` | Fondo `#B3261E`, texto `#FFFFFF`, borde `#B3261E` | Fondo `#FFFFFF`, texto `#8C1D30`, borde `#C5A059`, `scale(1.04)` |
| **Focus (`:focus-visible`)** | `outline: 2px solid #C5A059`, `outline-offset: 2px` | `outline: 2px solid #C5A059`, `outline-offset: 2px` | `outline: 2px solid #B3261E`, `outline-offset: 2px` | `outline: 2px solid #C5A059`, `outline-offset: 2px` |
| **Activo (`:active` / `aria-expanded="true"`)** | `transform: translateY(0) scale(0.98)`, fondo `#530F1B` | `transform: scale(0.98)`, fondo `#F9DCE1` | `transform: scale(0.98)`, fondo `#8F1D17` | Fondo `#FFFFFF`, texto `#8C1D30`, `box-shadow: 0 0 0 3px #C5A059` |
| **Error** *(si aplica tras fallo)* | No cambia permanentemente de color; se acompaña de alerta `.alert--error` arriba/debajo | Igual que primario | Igual que primario | Punto/borde indicador en `--color-error` si falló sincronización |
| **Deshabilitado / Cargando (`:disabled`)** | Fondo `#8C1D30` con `opacity: 0.55`, `cursor: not-allowed`, sin transformaciones | `opacity: 0.55`, borde `#E3DCDF`, texto `#595959`, `cursor: not-allowed` | `opacity: 0.55`, `cursor: not-allowed` | `opacity: 0.65`, `pointer-events: none` durante carga inicial |

### 6.2 Estados de campos de formulario (`.form-control`)

| Estado | Fondo | Borde | Sombra / Outline | Texto / Icono |
| :--- | :--- | :--- | :--- | :--- |
| **Normal** | `#FFFFFF` | `1px solid #E3DCDF` | Ninguna | `#222222` (placeholder `#595959` al 75%) |
| **Hover** | `#FFFFFF` | `1px solid #C7B8BD` | Ninguna | `#222222` |
| **Focus (`:focus-visible`)** | `#FFFFFF` | `1px solid #8C1D30` | `0 0 0 3px rgba(140, 29, 48, 0.18)` + `outline: none` | `#222222` |
| **Activo / Solo lectura (`readonly`)** | `#FBF9FA` | `1px solid #E3DCDF` | Ninguna | `#595959` (ej. email en perfil si no es editable directamente) |
| **Error (`.is-invalid` / `[aria-invalid="true"]`)** | `#FCEEEE` (sutil) o `#FFFFFF` | `1px solid #B3261E` | En foco: `0 0 0 3px rgba(179, 38, 30, 0.18)` | Mensaje inferior en `#B3261E` (`0.8rem`, `font-weight: 500`) |
| **Deshabilitado (`:disabled`)** | `#F2EFF0` | `1px solid #E3DCDF` | Ninguna | `#595959`, `opacity: 0.7`, `cursor: not-allowed` |

### 6.3 Estados de enlaces y tarjetas interactivas

- **Enlaces en auth (`.auth-link`)**: Color `#8C1D30`, `font-weight: 600`, `text-decoration: underline`, `text-underline-offset: 3px`. Hover: `#691423`. Focus-visible: `outline: 2px solid #C5A059; outline-offset: 2px; border-radius: 3px`.
- **Tarjetas / filas de historial**: Reposo `#FFFFFF` con borde inferior `1px solid #E3DCDF`; hover en fila `#FDF2F4`; evento actual/último acceso resaltado con badge `"Último acceso"` en `--carm-rojo-suave`.

---

## 7. Criterios de diseño responsive

Los breakpoints mantienen exactamente la convención *mobile-first* de [`css/styles.css`](css/styles.css):

| Rango | Media Query | Comportamiento en Galería (`index.html`) | Comportamiento en Cabecera y Acceso Usuario | Comportamiento en Vistas Auth y Perfil |
| :--- | :--- | :--- | :--- | :--- |
| **Móvil** | Base (`< 600px`) | Columna única (`flex-direction: column`), sidebar arriba con pills horizontales | `.site-header` apila `.brand` y `.main-nav`; `.header-auth` se sitúa en la **esquina superior derecha** alineado con `.brand` (solo icono circular de `40px` o avatar compacto) | Tarjeta centrada al `100%` con padding de página `1rem`, padding interno `1.5rem 1.25rem`; tabla de historial convertida en tarjetas apiladas (`display: block`) |
| **Tablet** | `@media (width >= 600px) and (width <= 800px)` | Galería en Grid de 2 columnas (`repeat(2, 1fr)`), sidebar arriba | `.site-header` pasa a `flex-direction: row; align-items: center; justify-content: space-between`; `.header-auth` a la derecha de `.main-nav` | Tarjeta auth con `max-width: 440px` centrada vertical y horizontalmente; perfil en 1–2 columnas |
| **Escritorio** | `@media (width > 800px)` | CSS Grid en `body` (`260px 1fr`: sidebar lateral + galería flex wrap `280px–420px`) | `.site-header` con `padding: 1rem 2rem`; `.header-auth` en esquina superior derecha mostrando icono/avatar + nombre/alias corto o texto `"Acceder"` | Tarjeta auth centrada (`padding: 2rem`); perfil en Grid de 2 columnas (`1fr 1.2fr` o sidebar de perfil + historial en tabla completa) |
| **Impresión** | `@media print` | Fondo blanco, texto negro, tarjetas en 2 columnas con descripciones visibles | Se ocultan `.sidebar`, `.main-nav`, `.overlay-actions` y **`.header-auth`** | Se ocultan botones de envío/cierre de sesión y controles interactivos; el historial queda legible en blanco y negro |

**Accesibilidad y movimiento**:
- En las vistas de `auth/`, usar `<meta name="viewport" content="width=device-width, initial-scale=1.0">` (sin `user-scalable=no`) para permitir zoom accesible.
- Respetar `@media (prefers-reduced-motion: reduce)` reduciendo `transition-duration` y `transform` a `0.01ms` / `none`.

---

## 8. Estilo de iconos y elementos gráficos

### 8.1 Sistema de iconografía

- **Formato**: **SVG inline** (sin librerías de fuentes externas ni dependencias extra), siguiendo el patrón ya utilizado en [`index.html`](index.html) para `.btn-like` y `.btn-external`.
- **Atributos estándar**:
  - `viewBox="0 0 24 24"`
  - `aria-hidden="true"` en iconos decorativos (acompañados de texto visible o `aria-label` en el botón padre).
  - `focusable="false"` para evitar doble tabulación en navegadores antiguos.
- **Tamaños**:
  - `16px × 16px`: Iconos en alertas inline, badges de estado e indicadores junto a etiquetas.
  - `20px × 20px`: Iconos en `.btn-icon`, botón de usuario de cabecera, botón mostrar/ocultar contraseña y botones de formulario.
  - `24px × 24px`: Iconos de cabecera de tarjeta de perfil o estado vacío.
- **Trazos y relleno**:
  - **Estilo contorno (recomendado para UI de formularios y usuario)**: `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`. Coincide con `.btn-like svg` (`stroke-width: 2`).
  - **Estilo sólido (acciones puntuales / badges)**: `fill="currentColor"`, `stroke="none"`. Coincide con `.btn-external svg` y el corazón marcado.

### 8.2 Inventario de iconos y recursos gráficos

- **Logotipos institucionales existentes**:
  - Favicon: `assets/img/logo-carm.png`
  - Cabecera principal y cabecera compacta en pantallas de autenticación: `assets/img/logo-carm-2.png` (`height="48"` en cabecera principal, `height="40"` en tarjetas de login/registro).
- **Iconos SVG inline previstos para el módulo de usuarios**:
  - `user` (acceso de usuario / perfil en esquina superior derecha)
  - `log-in` / `log-out` (iniciar / cerrar sesión)
  - `eye` / `eye-off` (mostrar / ocultar contraseña)
  - `lock` / `mail` (credenciales)
  - `clock` / `shield-check` (historial de accesos y seguridad)
  - `alert-circle` / `check-circle` (feedback de error y éxito)

---

## 9. Referencia directa `:root` para CSS

Este bloque resume todos los tokens para incorporarlos directamente en [`css/styles.css`](css/styles.css) y reutilizarlos en `css/auth.css`:

```css
:root {
  /* Marca institucional (Región de Murcia) */
  --carm-rojo: #8C1D30;
  --carm-rojo-oscuro: #691423;
  --carm-rojo-activo: #530F1B;
  --carm-rojo-suave: #FDF2F4;
  --carm-rojo-suave-activo: #F9DCE1;
  --carm-oro: #C5A059;
  --carm-oro-oscuro: #9E7B36;

  /* Neutros y superficies */
  --bg-page: #F7F5F5;
  --bg-card: #FFFFFF;
  --bg-surface-subtle: #FBF9FA;
  --bg-disabled: #F2EFF0;
  --bg-footer: #2B2123;
  --bg-media-fallback: #1A1A1A;
  --bg-icon-overlay: rgba(255, 255, 255, 0.92);
  --bg-user-btn: rgba(255, 255, 255, 0.14);
  --border-user-btn: rgba(255, 255, 255, 0.65);
  --bg-overlay-gradient: linear-gradient(to top, rgba(20, 5, 8, 0.85) 0%, rgba(20, 5, 8, 0.25) 60%, transparent 100%);
  --text-main: #222222;
  --text-muted: #595959;
  --text-on-brand: #FFFFFF;
  --text-on-footer: #EFEFEF;
  --border-subtle: #E3DCDF;
  --border-strong: #C7B8BD;

  /* Semánticos */
  --color-success: #1F6E43;
  --color-success-bg: #ECF7F0;
  --color-success-border: #B7E1C7;
  --color-error: #B3261E;
  --color-error-bg: #FCEEEE;
  --color-error-border: #F1B8B5;
  --color-warning: #9A6700;
  --color-warning-bg: #FEF6E6;
  --color-warning-border: #F3D89B;
  --color-info: #2B5B84;
  --color-info-bg: #EEF4FA;
  --color-info-border: #BFD3E6;

  /* Tipografía */
  --font-sans: "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --fs-page-title: 1.625rem;
  --fs-brand: 1.4rem;
  --fs-section-title: 1.2rem;
  --fs-card-title: 1.05rem;
  --fs-body: 1rem;
  --fs-subtitle: 0.95rem;
  --fs-overline: 0.95rem;
  --fs-control: 0.9rem;
  --fs-label: 0.875rem;
  --fs-sm: 0.85rem;
  --fs-helper: 0.8rem;
  --fs-brand-sub: 0.78rem;
  --fs-badge: 0.72rem;

  /* Espaciado y layout */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --sidebar-width: 260px;
  --auth-container-max: 440px;
  --profile-container-max: 920px;
  --control-height: 44px;
  --icon-btn-size: 40px;

  /* Radios, sombras y movimiento */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-card: 14px;
  --radius-pill: 999px;
  --radius-circle: 50%;
  --shadow-card: 0 4px 14px rgba(140, 29, 48, 0.08);
  --shadow-hover: 0 14px 28px rgba(140, 29, 48, 0.20);
  --shadow-checked: 0 10px 24px rgba(140, 29, 48, 0.22);
  --shadow-icon: 0 2px 8px rgba(0, 0, 0, 0.25);
  --shadow-dropdown: 0 10px 25px rgba(34, 34, 34, 0.16);
  --text-shadow-overlay: 0 1px 3px rgba(0, 0, 0, 0.7);
  --focus-ring-rojo: 0 0 0 3px rgba(140, 29, 48, 0.18);
  --focus-ring-error: 0 0 0 3px rgba(179, 38, 30, 0.18);
  --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
}
```
