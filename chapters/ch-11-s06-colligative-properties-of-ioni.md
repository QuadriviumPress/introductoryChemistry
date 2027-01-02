---
downloads:
  - file: ../exports/ch-11.pdf
    title: Download chapter PDF
    static: true
title: "11.6 Colligative Properties of Ionic Solutes"
---

(sec:ch11:s06)=

# 11.6 Colligative Properties of Ionic Solutes

[Key Takeaways](#review-11-s06-takeaway) · [Exercises](#review-11-s06)

```{note} Learning Objective

1. Determine the colligative properties of solutions of ionic solutes.
```

In {ref}`Section 11.5 "Colligative Properties of Solutions" <sec:ch11:s05>`, we considered the colligative properties of solutions with molecular solutes. What about solutions with ionic solutes? Do they exhibit colligative properties?

There is a complicating factor: ionic solutes separate into ions when they dissolve. This increases the total number of particles dissolved in solution and *increases the impact on the resulting colligative property*. Historically, this greater-than-expected impact on colligative properties was one main piece of evidence for ionic compounds separating into ions (increased electrical conductivity was another piece of evidence).

For example, when NaCl dissolves, it separates into two ions:

$$
\text{NaCl(s) }\rightarrow{}\text{ Na}^{+}\text{(aq) + Cl}^{-}\text{(aq)}
$$

This means that a 1 M solution of NaCl actually has a net particle concentration of 2 M. The observed colligative property will then be twice as large as expected for a 1 M solution.

It is easy to incorporate this concept into our equations to calculate the respective colligative property. We define the **van’t Hoff factor** (*The number of particles each solute formula unit breaks apart into when it dissolves.*) (*i*) as the number of particles each solute formula unit breaks apart into when it dissolves. Previously, we have always tacitly assumed that the van’t Hoff factor is simply 1. But for some ionic compounds, *i* is not 1, as shown in {ref}`Table 11.5 "Ideal van’t Hoff Factors for Ionic Compounds" <tbl:ch11:s06:t01>`.

```{table} Ideal van’t Hoff Factors for Ionic Compounds
:label: tbl:ch11:s06:t01

| Compound | *i* |
| --- | --- |
| NaCl | 2 |
| KBr | 2 |
| LiNO<sub>3</sub> | 2 |
| CaCl<sub>2</sub> | 3 |
| Mg(C<sub>2</sub>H<sub>3</sub>O<sub>2</sub>)<sub>2</sub> | 3 |
| FeCl<sub>3</sub> | 4 |
| Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> | 5 |
```

The ideal van’t Hoff factor is equal to the number of ions that form when an ionic compound dissolves.

```{exercise}
:label: ex:ball-ch11-s06-n02

**Example 20**

Predict the van’t Hoff factor for Sr(OH)<sub>2</sub>.
```

```{solution} ex:ball-ch11-s06-n02
:label: sol:ball-ch11-s06-n02
:class: dropdown

When Sr(OH)<sub>2</sub> dissolves, it separates into one Sr<sup>2+</sup> ion and two OH<sup>−</sup> ions:

$\text{Sr(OH)}_{2}\text{ }\rightarrow{}\text{ Sr}^{2+}\text{(aq) + 2OH}^{-}\text{(aq)}$

Because it breaks up into three ions, its van’t Hoff factor is 3.
```

```{exercise}
:label: ex:ball-ch11-s06-n02-ty2

**Test Yourself**

What is the van’t Hoff factor for Fe(NO<sub>3</sub>)<sub>3</sub>?
```

```{solution} ex:ball-ch11-s06-n02-ty2
:label: sol:ball-ch11-s06-n02-ty2
:class: dropdown

4
```

It is the “ideal” van’t Hoff factor because this is what we expect from the ionic formula. However, this factor is usually correct only for dilute solutions (solutions less than 0.001 M). At concentrations greater than 0.001 M, there are enough interactions between ions of opposite charge that the net concentration of the ions is less than expected—sometimes significantly. The actual van’t Hoff factor is thus less than the ideal one. Here, we will use ideal van’t Hoff factors.

Revised equations to calculate the effect of ionization are then easily produced:

$$
\Delta{}T_{\text{b}}\text{ = }\mathit{imK}_{\text{b}}
$$

$$
\Delta{}T_{\text{f}}\text{ = }\mathit{imK}_{\text{g}}
$$

$$
\Pi{}\text{ = }\mathit{iMRT}
$$

where all variables have been previously defined. To calculate vapor pressure depression according to Raoult’s law, the mole fraction of solvent particles must be recalculated to take into account the increased number of particles formed on ionization.

```{exercise}
:label: ex:ball-ch11-s06-n03

**Example 21**

Determine the freezing point of a 1.77 *m* solution of NaCl in H<sub>2</sub>O.
```

```{solution} ex:ball-ch11-s06-n03
:label: sol:ball-ch11-s06-n03
:class: dropdown

For NaCl, we need to remember to include the van’t Hoff factor, which is 2. Otherwise, the calculation of the freezing point is straightforward:

$\Delta{}T_{\text{f}}\text{ = (2)(1.77 }m\text{)(1.86}^{\circ}\text{C/}m\text{) = 6.58}^{\circ}\text{C}$

This represents the change in the freezing point, which is decreasing. So we have to subtract this change from the normal freezing point of water, 0.00°C:

$\text{0.00 }-\text{ 6.58 = }-\text{6.58}^{\circ}\text{C}$
```

```{exercise}
:label: ex:ball-ch11-s06-n03-ty2

**Test Yourself**

Determine the boiling point of a 0.887 m solution of CaCl<sub>2</sub> in H<sub>2</sub>O.
```

```{solution} ex:ball-ch11-s06-n03-ty2
:label: sol:ball-ch11-s06-n03-ty2
:class: dropdown

101.36°C
```

```{tip} Food and Drink App: Salting Pasta Cooking Water

When cooking dried pasta, many recipes call for salting the water before cooking the pasta. Some argue—with colligative properties on their side—that adding salt to the water raises the boiling point, thus cooking the pasta faster. Is there any truth to this?

To judge the veracity of this claim, we can calculate how much salt should be added to the water to raise the boiling temperature by 1.0°C, with the presumption that dried pasta cooks noticeably faster at 101°C than at 100°C (although a 1° difference may make only a negligible change in cooking times). We can calculate the molality that the water should have:

$\text{1.0}^{\circ}\text{C = }m\text{(0.512}^{\circ}\text{C/}m\text{)}$

$m\text{ = 1.95}$

We have ignored the van’t Hoff factor in our estimation because this obviously is not a dilute solution. Let us further assume that we are using 4 L of water (which is very close to 4 qt, which in turn equals 1 gal). Because 4 L of water is about 4 kg (it is actually slightly less at 100°C), we can determine how much salt (NaCl) to add:

$$
4{\text{ kg H}}_{\text{2}}\text{O}\times{}\frac{1.95\text{ mol NaCl}}{{\text{ kg H}}_{\text{2}}\text{O}}\times{}\frac{58.5\text{ g NaCl}}{\text{1}\text{ mol NaCl}}=456.3\text{ g NaCl}
$$

This is just over 1 lb of salt and is equivalent to nearly 1 cup in the kitchen. In your experience, do you add almost a cup of salt to a pot of water to make pasta? Certainly not! A few pinches, perhaps one-fourth of a teaspoon, but not almost a cup! It is obvious that the little amount of salt that most people add to their pasta water is not going to significantly raise the boiling point of the water.

So why do people add some salt to boiling water? There are several possible reasons, the most obvious of which is taste: adding salt adds a little bit of salt flavor to the pasta. It cannot be much because most of the salt remains in the water, not in the cooked pasta. However, it may be enough to detect with our taste buds. The other obvious reason is habit; recipes tell us to add salt, so we do, even if there is little scientific or culinary reason to do so.
```

```{figure} ../images/restored/pasta.avif
:label: fig:ch11:pasta-water
:enumerated: false
:alt: Pasta cooking in boiling water in a pot on a stove.
:align: center
:width: 70%

**Salting Pasta Water.** Pasta cooks in boiling water. Adding a small amount of salt changes the flavor much more noticeably than it changes the boiling temperature.

Credits: [Pasta boiling — MarkTraceur](https://commons.wikimedia.org/wiki/File:Pasta_boiling.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0). Images resized for the web.
```

(review-11-s06-takeaway)=
## Review

```{important} Key Takeaways

- For ionic solutes, the calculation of colligative properties must include the fact that the solutes separate into multiple particles when they dissolve.
- The equations for calculating colligative properties of solutions of ionic solvents include the van’t Hoff factor, *i*.
```

(review-11-s06)=
## Exercises

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa01

**Exercise 1.**

Explain why we need to consider a van’t Hoff factor for ionic solutes but not for molecular solutes.
```

```{solution} ex:ball-ch11-s06-qs01-qd01-qa01
:label: sol:ball-ch11-s06-qs01-qd01-qa01
:class: dropdown

Ionic solutes separate into more than one particle when they dissolve, whereas molecular solutes do not.
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa02

**Exercise 2.**

NaCl is often used in winter to melt ice on roads and sidewalks, but calcium chloride (CaCl<sub>2</sub>) is also used. Which would be better (on a mole-by-mole basis), and why?
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa03

**Exercise 3.**

Calculate the boiling point of an aqueous solution of NaNO<sub>3</sub> made by mixing 15.6 g of NaNO<sub>3</sub> with 100.0 g of H<sub>2</sub>O. Assume an ideal van’t Hoff factor.
```

```{solution} ex:ball-ch11-s06-qs01-qd01-qa03
:label: sol:ball-ch11-s06-qs01-qd01-qa03
:class: dropdown

101.9°C
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa04

**Exercise 4.**

Many labs use a cleaning solution of KOH dissolved in C<sub>2</sub>H<sub>5</sub>OH. If 34.7 g of KOH were dissolved in 88.0 g of C<sub>2</sub>H<sub>5</sub>OH, what is the boiling point of this solution? The normal boiling point of C<sub>2</sub>H<sub>5</sub>OH is 78.4°C and its *K*<sub>b</sub> = 1.19°C/*m*. Assume an ideal van’t Hoff factor.
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa05

**Exercise 5.**

What is the freezing point of a solution made by dissolving 345 g of CaCl<sub>2</sub> in 1,550 g of H<sub>2</sub>O? Assume an ideal van’t Hoff factor.
```

```{solution} ex:ball-ch11-s06-qs01-qd01-qa05
:label: sol:ball-ch11-s06-qs01-qd01-qa05
:class: dropdown

−11.2°C
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa06

**Exercise 6.**

A classic homemade ice cream can be made by freezing the ice cream mixture using a solution of 250 g of NaCl dissolved in 1.25 kg of ice water. What is the temperature of this ice water? Assume an ideal van’t Hoff factor.
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa07

**Exercise 7.**

Seawater can be approximated as a 3.5% NaCl solution by mass; that is, 3.5 g of NaCl are combined with 96.5 g H<sub>2</sub>O. What is the osmotic pressure of seawater? Assume an ideal van’t Hoff factor.
```

```{solution} ex:ball-ch11-s06-qs01-qd01-qa07
:label: sol:ball-ch11-s06-qs01-qd01-qa07
:class: dropdown

30.3 atm
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa08

**Exercise 8.**

The osmotic pressure of blood is 7.65 atm at 37°C. If blood were considered a solution of NaCl, what is the molar concentration of NaCl in blood? Assume an ideal van’t Hoff factor.
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa09

**Exercise 9.**

What is the vapor pressure of an aqueous solution of 36.4 g of KBr in 199.5 g of H<sub>2</sub>O if the vapor pressure of H<sub>2</sub>O at the same temperature is 32.55 torr? What other solute(s) would give a solution with the same vapor pressure? Assume an ideal van’t Hoff factor.
```

```{solution} ex:ball-ch11-s06-qs01-qd01-qa09
:label: sol:ball-ch11-s06-qs01-qd01-qa09
:class: dropdown

30.86 torr; any two-ion salt should have the same effect.
```

```{exercise}
:label: ex:ball-ch11-s06-qs01-qd01-qa10

**Exercise 10.**

Assuming an ideal van’t Hoff factor, what mole fraction is required for a solution of Mg(NO<sub>3</sub>)<sub>2</sub> to have a vapor pressure of 20.00 torr at 25.0°C? The vapor pressure of the solvent is 23.61 torr at this temperature.
```
