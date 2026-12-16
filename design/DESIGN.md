---
version: alpha
name: Survey
description: "For apps about terrain and three dimensions: lidar, point clouds,
  elevation, site surveys, mining, construction progress and 3D scenes. The
  reader inspects a place precisely. Technical and quiet, with one bright signal
  for what was found."
colors:
  primary: "#007ac2"
  primary-hover: "#005e95"
  primary-active: "#004b78"
  background: "#eef2f3"
  surface: "#f9fbfb"
  surface-container: "#e1e7e9"
  on-surface: "#0a1216"
  on-surface-variant: "#48555d"
  outline: "#c5cfd4"
  on-primary: "#ffffff"
  header: "#004c73"
  on-header: "#ffffff"
  header-accent: "#f89927"
  chart-1: "#007ac2"
  chart-2: "#f89927"
  chart-3: "#00a9a5"
  chart-4: "#6b4fa1"
  chart-5: "#d64541"
  chart-6: "#4c9f38"
  chart-7: "#9d4edd"
  chart-8: "#596b75"
  primary-dark: "#00a9e0"
  primary-hover-dark: "#32bdea"
  primary-active-dark: "#64cdf0"
  background-dark: "#071b2b"
  surface-dark: "#0b2a3d"
  surface-container-dark: "#123f58"
  on-surface-dark: "#f4fbff"
  on-surface-variant-dark: "#b8d2e2"
  outline-dark: "#2e7396"
  on-primary-dark: "#042333"
  header-dark: "#004c73"
  on-header-dark: "#ffffff"
  header-accent-dark: "#f89927"
  chart-1-dark: "#00a9e0"
  chart-2-dark: "#f89927"
  chart-3-dark: "#43d6c6"
  chart-4-dark: "#a78bfa"
  chart-5-dark: "#ff826e"
  chart-6-dark: "#8ed66b"
  chart-7-dark: "#e993ff"
  chart-8-dark: "#b7d6e6"
typography:
  body-md:
    fontFamily: '"Segoe UI", "Helvetica Neue", Arial, "Microsoft YaHei", "PingFang
      SC", sans-serif'
    fontSize: 13px
    lineHeight: 1.45
  headline-sm:
    fontSize: 15px
  headline-lg:
    fontSize: 30px
    fontWeight: 300
    letterSpacing: -0.035em
rounded:
  md: 4px
spacing:
  sm: 10px
  md: 16px
---

# Survey

## Overview

For apps about terrain and three dimensions: lidar, point clouds, elevation, site surveys, mining, construction progress and 3D scenes. The reader inspects a place precisely. Technical and quiet, with one bright signal for what was found.

## Colors

Blue-black surfaces with pale steel text and one lime in dark mode. Light mode is cool grey paper with a deep moss accent, a blue-black header and lime figures on it. Lime marks the finding and the selection, never a large area.

## Typography

One sans, with the app title and the figures large and light. Panel and block titles are small capitals. State a measurement with its unit and its datum or method. Content a behavior draws inherits the page's font and size.

## Layout

Favor a floating panel of measurements over the scene, leaving the terrain visible for inspection.

## Elevation & Depth

Hairline frames and no shadow in a docked layout. Floating panels are translucent with a blur, so the scene stays present behind them.

## Shapes

Small corners on panels and blocks; chips stay fully round.

## Components

- **KPI:** measured quantities with units: area, volume, elevation range, point density.
- **List:** survey areas, flights or features, with the date or the measure as the subtitle; `places` moves the camera between them.
- **Selector:** chips for a category or a level; `steps` for an ordered sequence such as dates or phases.
- **Chart:** sorted bars to rank, a donut only for parts of one whole.
- **Buttons:** one primary action in a panel, labeled with a short verb.

## Map

Imagery or a dark gray basemap, and a Web Scene where height matters. Keep overlays thin so the surface reads.

## Do's and Don'ts

- Do let the scene fill the page.
- Do give each measure its unit and method.
- Don't fill a panel with lime.
- Don't cover the terrain with opaque panels.
