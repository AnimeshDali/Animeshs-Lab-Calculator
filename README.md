# Animesh's Lab Calculator

Five bench tools in one web page: a **scientific calculator** with a two-line math display, a **grapher**, a
**lab concentration converter**, a **weekly work-hours planner** and a **molar-to-picomolar reference**.
There is nothing to install and no account.

**Use it in your browser:**
https://animeshdali.github.io/Animeshs-Lab-Calculator/

**Your work stays on your device.** Nothing is uploaded. The tape, memory, graphs, converter inputs and
logged hours are kept in your browser's local storage, and the page needs the internet only the first time,
to load its fonts.

## Put it on your phone

It installs to the home screen and opens full-screen, with no address bar. After the first visit it works
with no signal, so it is usable in a cold room or a basement.

**Android (Chrome):** open the link above → menu **⋮** → **Add to Home screen** (or the **Install app**
prompt, if Chrome offers it).

**iPhone / iPad (Safari):** open the link above → the share button <kbd>↑</kbd> → **Add to Home Screen**.
This must be Safari; on iOS, Chrome and Firefox cannot install a web app.

The buttons are sized for a thumb, and the calculator, graph panel and converter all reflow to one column on
a narrow screen.

## Use it offline on a computer

Download [`index.html`](index.html) and open it. One file, no build step, no server — it runs from a
double-click. Everything works except the home-screen install, which browsers only offer over `https`.

Or download [`Open-Lab-Calculator.html`](Open-Lab-Calculator.html) and keep it on your desktop: it is a
one-click shortcut that opens the online version in your browser.

## Tabs

### Calc

A two-line natural-display scientific calculator.

- The fraction key (or <kbd>/</kbd>) builds a **stacked fraction**. A number typed just before it becomes the
  numerator; <kbd>▼</kbd> or <kbd>▶</kbd> moves to the denominator. `√` and `xʸ` work the same way.
- Answers come back **exact** where they can — fractions, multiples of π, and surds (`sin 45°` → `√2⁄2`).
  **S⇔D** switches to a decimal.
- SHIFT and ALPHA layers, ENG notation, memory (`M+`, `STO`/`RCL` into A–F, X, Y, M), `CALC`, `SOLVE`, `∫`,
  `d/dx`, `Σ`, `nPr`/`nCr`, and Deg/Rad/Gra with Norm1/Norm2 under `MODE`.
- Every answer lands on the tape beside it; tap one to edit it again.

### Graph

A Desmos-style grapher.

| type this | and you get |
|---|---|
| `y = x²` | a function |
| `x² + y² = 9` | an implicit curve |
| `r = 2cos(3θ)` | a polar curve |
| `(cos t, 2sin t)` | a parametric curve |
| `y < x + 1` | a shaded inequality |
| `f(x) = x³ − x` then `f'(x)` | a function and its derivative |
| `y = √x {0 < x < 4}` | a curve with a domain limit |

Any letter you have not defined gets a slider. Tap a curve to trace it and read off its roots, turning points
and intersections.

### Convert

Lab concentrations, linked through molecular weight.

- **Mass per volume** (g/L, mg/mL, µg/mL, ng/µL, % w/v, ppm …) and **molar** (M down to fM), converted
  through the MW.
- **MW** from a chemical formula — hydrates like `MgCl2·6H2O` parse correctly — or from a list of common
  reagents.
- **Make a solution:** the mass to weigh for a target concentration and final volume.
- **Dilution:** C₁V₁ = C₂V₂, including stock notation like 10X → 1X.
- Mass, volume, amount and temperature units as well.

Tap any result row to copy the number.

### Hours

A weekly clock-in planner.

- Set your weekly hours (37.5, say) and which days you work, then log each day as `7.2`, `7:12` or
  `7h 12m`. Mark days off.
- It works out what is left, splits it over the days still open, and gives you a finish time from your start
  time: 37.5 − 7.2 − 9.9 = 20.4 h → 20.4 ÷ 3 = 6.8 h a day → 9:00 AM + 6 h 48 min = **3:48 PM**.
- It also suggests other ways to land on the total — a short last day, an earlier start, catching up early in
  the week — and includes a plain time calculator.

### M → pM

Every step from M down to pM is ×1,000.

| 1 M equals | Power of ten | Written out |
|---|---|---|
| mM | 10³ | 1,000 |
| µM | 10⁶ | 1,000,000 |
| nM | 10⁹ | 1,000,000,000 |
| pM | 10¹² | 1,000,000,000,000 |

## Related

[Ribosome and RNA Wet Lab Data Plotting Tools](https://github.com/AnimeshDali/Ribosome-and-RNA-Wet-Lab-Data-Plotting-Tools) —
polysome profiles, volcano plots and bar plots, in the same style.

## License

MIT; see [LICENSE](LICENSE).
