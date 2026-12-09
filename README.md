# Animesh's Lab Calculator

A single-page web app for bench work: a scientific calculator, a graphing tool, a lab concentration converter, a weekly work-hours planner and a molar-to-picomolar reference. Everything lives in one file, `index.html`, with no build step and no server.

## Use it

Open `index.html` in any modern browser. Your work (tape, memory, graphs, converter inputs, hours) is saved in that browser's local storage.

## Tabs

**Calc**: a two-line math-display scientific calculator.
- The fraction key (or `/` on a keyboard) builds a stacked fraction. A number typed just before it becomes the numerator; ▼ or ▶ moves to the denominator. √ and xʸ work the same way.
- Answers show as fractions, π multiples and surds (sin 45° → √2⁄2), and S⇔D switches to decimal.
- SHIFT and ALPHA layers, ENG notation, memory (M+, STO/RCL into A–F, X, Y, M), CALC, SOLVE, ∫, d/dx, Σ, nPr/nCr, and Deg/Rad/Gra with Norm1/Norm2 in MODE.

**Graph**: a Desmos-style grapher.
- `y = x²`, `x² + y² = 9`, `r = 2cos(3θ)`, `(cos t, 2sin t)`, points, inequalities, `f(x) = …` with `f'(x)`, and domain limits like `{0 < x < 2}`.
- Undefined letters get sliders. Tap a curve to trace it and show roots, turning points and intersections.

**Convert**: lab concentrations.
- Mass per volume (g/L, mg/mL, µg/mL, ng/µL, % w/v, ppm …) and molar (M to fM), linked through molecular weight.
- MW from a chemical formula (hydrates like `MgCl2·6H2O` work) or a list of common reagents.
- Make-a-solution (mass to weigh) and dilution (C₁V₁ = C₂V₂, including 10X → 1X) helpers, plus mass, volume, amount and temperature units.

**Hours**: weekly clock-in planner.
- Set weekly hours (e.g. 37.5) and workdays, log hours per day as `7.2`, `7:12` or `7h 12m`, and mark days off.
- It works out the hours left, splits them over the open days, and gives finish times from your start time. Example: 37.5 − 7.2 − 9.9 = 20.4 h; 20.4 ÷ 3 = 6.8 h a day; 9:00 AM + 6 h 48 min = 3:48 PM.
- It also suggests other ways to make up the hours (usual days with a short last day, starting earlier, catching up early), and has a time calculator.

**M → pM**: every step from M down to pM is ×1,000.

| 1 M equals | Power of ten | Written out |
|---|---|---|
| mM | 10³ | 1,000 |
| µM | 10⁶ | 1,000,000 |
| nM | 10⁹ | 1,000,000,000 |
| pM | 10¹² | 1,000,000,000,000 |
