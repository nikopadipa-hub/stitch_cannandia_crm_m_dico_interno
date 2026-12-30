---
name: "Cannandia Clínico"
description: "Sistema interno de seguimiento clínico, historia médica y control de dosis para especialistas de Cannandia."
---

## Overview

Cannandia Clínico es un sistema interno de trabajo diseñado para el especialista que acompaña la evolución médica de cada paciente. La interfaz transmite calma, rigor clínico y calidez botánica: evita tanto la frialdad hospitalaria azul/blanca como la estética recreativa saturada. Prioriza la legibilidad prolongada en escritorio, el escaneo rápido de antecedentes médicos y la precisión al registrar síntomas, dosis y ajustes terapéuticos en cada consulta.

El estilo combina superficies claras de tono salvia suave con tarjetas blancas elevadas de bordes redondeados orgánicos (`16px`), pastillas de estado y selección (`full`), y una jerarquía tipográfica clara que separa la lectura clínica de los datos numéricos de dosificación.

## Colors

La paleta **Botanical Sage** parte de un verde botánico profundo como color primario de acción y foco clínico, equilibrado con acentos cálidos en terracota para alertas suaves de seguimiento y etiquetas de atención. El fondo general en blanco salvia reduce el deslumbramiento durante jornadas largas de consulta.

- **Primary (`#144226` / `#2D5A3C`):** Botones principales de guardado, estados activos de navegación, indicadores de evolución favorable.
- **Secondary (`#8E4E20`):** Etiquetas de ajuste terapéutico, recordatorios de seguimiento y acentos cálidos.
- **Surface (`#F9FAF7` → `#FFFFFF`):** Capas tonales limpias donde el formulario activo destaca sobre el lienzo base.
- **Error (`#BA1A1A`):** Reservado estrictamente para alergias críticas, contraindicaciones o errores de validación.

```yaml
colors:
  accent: "#C87D4B"
  success: "#1F6E43"
  on-success: "#FFFFFF"
  warning: "#A15C07"
  on-warning: "#FFFFFF"
  light:
    primary: "#144226"
    on-primary: "#FFFFFF"
    primary-container: "#2D5A3C"
    on-primary-container: "#9ED0AA"
    secondary: "#8E4E20"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFAB75"
    on-secondary-container: "#783D10"
    tertiary: "#5C2B34"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#77414A"
    on-tertiary-container: "#F9B1BB"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9FAF7"
    on-background: "#191C1B"
    surface: "#F9FAF7"
    surface-dim: "#D9DAD8"
    surface-bright: "#F9FAF7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F4F1"
    surface-container: "#EDEEEB"
    surface-container-high: "#E7E8E6"
    surface-container-highest: "#E2E3E0"
    on-surface: "#191C1B"
    surface-variant: "#DDE5DB"
    on-surface-variant: "#414942"
    outline: "#717971"
    outline-variant: "#C1C9BF"
    inverse-surface: "#2E312F"
    inverse-on-surface: "#F0F1EE"
    inverse-primary: "#A1D2AC"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#A1D2AC"
    on-primary: "#07381D"
    primary-container: "#2D5A3C"
    on-primary-container: "#9ED0AA"
    secondary: "#FFB689"
    on-secondary: "#512300"
    secondary-container: "#713709"
    on-secondary-container: "#F4A26D"
    tertiary: "#FCB3BD"
    on-tertiary: "#50212A"
    tertiary-container: "#77414A"
    on-tertiary-container: "#F9B1BB"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111413"
    on-background: "#E2E3E0"
    surface: "#111413"
    surface-dim: "#111413"
    surface-bright: "#373A38"
    surface-container-lowest: "#0C0F0D"
    surface-container-low: "#191C1B"
    surface-container: "#1D201F"
    surface-container-high: "#282B29"
    surface-container-highest: "#333534"
    on-surface: "#E2E3E0"
    surface-variant: "#414942"
    on-surface-variant: "#C1C9BF"
    outline: "#8B938A"
    outline-variant: "#414942"
    inverse-surface: "#E2E3E0"
    inverse-on-surface: "#2E312F"
    inverse-primary: "#3B6849"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Se utiliza una tríada tipográfica de alta legibilidad clínica: **Outfit** para encabezados y títulos de sección con geometría amable, **Source Sans 3** para formularios, notas médicas y etiquetas de interfaz, y **Source Code Pro** para valores exactos de dosificación (`mg`, `ml`, proporciones `CBD:THC`) y fechas clínicas.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Source Sans 3"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Source Sans 3"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

El sistema está optimizado para uso interno en escritorio (`1280px`+) con una grilla fluida de 12 columnas y un máximo de `1360px` centrado. En vistas de consulta clínica se emplea una disposición dividida (**Split Clinical Sheet**): una columna izquierda fija o contextual (`360px`–`400px`) con el resumen médico del paciente y su dosis previa, y un área principal amplia a la derecha para registrar síntomas, dosis y evolución.

La escala de espaciado sigue un paso base de `8px` con medio paso de `4px` para microajustes dentro de controles clínicos.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
```

## Elevation & Depth

La jerarquía visual se apoya en capas tonales suaves (`surface` `#F9FAF7` → `surface-container-low` `#F3F4F1` → `surface-container-lowest` `#FFFFFF`) combinadas con bordes sutiles de `1px` en `outline-variant` y sombras ambientales muy difusas (`0 2px 12px rgba(20, 66, 38, 0.05)`) únicamente en tarjetas interactivas y barras de acción fijas. No se usan desenfoques de vidrio (`backdrop-blur`) ni sombras pesadas.

## Shapes

El lenguaje de formas **Organic Pill** combina tarjetas contenedoras amplias de esquinas suavemente redondeadas (`16px`), campos de entrada cómodos (`10px`) y botones, chips de síntomas y etiquetas clínicas en forma de píldora (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son sobrias, rápidas y predecibles para no interrumpir el ritmo de captura durante una consulta en vivo. Los cambios de estado en chips, botones e interruptores responden en `100ms`; la expansión de bloques opcionales (como campos de dosis personalizada) ocurre en `220ms` con desaceleración suave. Se respeta `prefers-reduced-motion` y no se animan propiedades de diseño continuo.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Clínico, claro, cercano y directo en español. Evita tecnicismos innecesarios y frases de marketing; cada etiqueta comunica un dato médico o una acción concreta.
- **Capitalización:** Tipo oración (`Sentence case`) en todos los encabezados, botones, etiquetas de formulario y chips.
- **Terminología:** Se usa *Paciente* o *Cliente* de forma consistente según el contexto clínico (*Paciente* dentro de la historia médica y consulta), *Dosis actual* / *Dosis recomendada*, *Síntomas reportados*, y *Evolución*.
- **Etiquetas de acción:** Siempre en infinitivo o verbo directo orientado al resultado (`Guardar consulta`, `Registrar nueva dosis`, `Ver historia completa`, `Añadir producto`).
- **Estados vacíos y errores:** Mensajes breves que indican qué falta o qué hacer a continuación (p. ej., *"Selecciona al menos un síntoma para registrar la evolución"*).
- **Números, fechas y unidades:** Fechas en formato `DD MMM AAAA` (`30 Dic 2026`), dosis con unidades explícitas (`15 mg CBD · 2.5 mg THC`, `0.5 ml c/12h`) y clase `tabular-nums` en todas las cifras médicas.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
