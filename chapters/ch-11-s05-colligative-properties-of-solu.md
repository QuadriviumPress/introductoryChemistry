---
downloads:
  - file: ../exports/ch-11.pdf
    title: Download chapter PDF
    static: true
title: "11.5 Colligative Properties of Solutions"
---

(sec:ch11:s05)=

# 11.5 Colligative Properties of Solutions

[Key Takeaways](#review-11-s05-takeaway) · [Exercises](#review-11-s05)

```{note} Learning Objectives

1. Name the four colligative properties.
2. Calculate changes in vapor pressure, melting point, and boiling point of solutions.
3. Calculate the osmotic pressure of solutions.
```

The properties of solutions are very similar to the properties of their respective pure solvents. This makes sense because the majority of the solution *is* the solvent. However, some of the properties of solutions differ from pure solvents in measurable and predictable ways. The differences are proportional to the fraction that the solute particles occupy in the solution. These properties are called **colligative properties** (*A property of solutions related to the fraction that the solute particles occupy in the solution, not their identity.*); the word *colligative* comes from the Greek word meaning “related to the number,” implying that these properties are related to the number of solute particles, not their identities.

Before we introduce the first colligative property, we need to introduce a new concentration unit. The **mole fraction** (*The ratio of the number of moles of a component to the total number of moles in a system.*) of the *i*th component in a solution, χ<sub>*i*</sub>, is the number of moles of that component divided by the total number of moles in the sample:

$$
{\chi{}}_{i}=\frac{\text{moles of }i\text{th component}}{\text{total moles}}
$$

(χ is the lowercase Greek letter chi.) The mole fraction is always a number between 0 and 1 (inclusive) and has no units; it is just a number.

```{exercise}
:label: ex:ball-ch11-s05-n02

**Example 15**

A solution is made by mixing 12.0 g of C<sub>10</sub>H<sub>8</sub> in 45.0 g of C<sub>6</sub>H<sub>6</sub>. What is the mole fraction of C<sub>10</sub>H<sub>8</sub> in the solution?
```

```{solution} ex:ball-ch11-s05-n02
:label: sol:ball-ch11-s05-n02
:class: dropdown

We need to determine the number of moles of each substance, add them together to get the total number of moles, and then divide to determine the mole fraction of C<sub>10</sub>H<sub>8</sub>. The number of moles of C<sub>10</sub>H<sub>8</sub> is as follows:

$$
12.0{\text{ g C}}_{\text{10}}{\text{H}}_{\text{8}}\times{}\frac{{\text{1 mol C}}_{\text{10}}{\text{H}}_{\text{8}}}{128.18{\text{ g C}}_{\text{10}}{\text{H}}_{\text{8}}}=0.0936{\text{ mol C}}_{\text{10}}{\text{H}}_{\text{8}}
$$

The number of moles of C<sub>6</sub>H<sub>6</sub> is as follows:

$$
45.0{\text{ g C}}_{\text{6}}{\text{H}}_{\text{6}}\times{}\frac{{\text{1 mol C}}_{\text{6}}{\text{H}}_{\text{6}}}{78.12{\text{ g C}}_{\text{6}}{\text{H}}_{\text{6}}}=0.576{\text{ mol C}}_{\text{6}}{\text{H}}_{\text{6}}
$$

The total number of moles is

$\text{0.0936 mol + 0.576 mol = 0.670 mol}$

Now we can calculate the mole fraction of C<sub>10</sub>H<sub>8</sub>:

$$
{\chi{}}_{{\text{C}}_{10}{\text{H}}_{8}}=\frac{0.0936\text{ mol}}{0.670\text{ mol}}=0.140
$$

The mole fraction is a number between 0 and 1 and is unitless.
```

```{exercise}
:label: ex:ball-ch11-s05-n02-ty2

**Test Yourself**

A solution is made by mixing 33.8 g of CH<sub>3</sub>OH in 50.0 g of H<sub>2</sub>O. What is the mole fraction of CH<sub>3</sub>OH in the solution?
```

```{solution} ex:ball-ch11-s05-n02-ty2
:label: sol:ball-ch11-s05-n02-ty2
:class: dropdown

0.275
```

A useful thing to note is that the sum of the mole fractions of all substances in a mixture equals 1. Thus the mole fraction of C<sub>6</sub>H<sub>6</sub> in Example 15 could be calculated by evaluating the definition of mole fraction a second time, or—because there are only two substances in this particular mixture—we can subtract the mole fraction of the C<sub>10</sub>H<sub>8</sub> from 1 to get the mole fraction of C<sub>6</sub>H<sub>6</sub>.

Now that this new concentration unit has been introduced, the first colligative property can be considered. As was mentioned in {ref}`Chapter 10 "Solids and Liquids" <ch:ch10>`, all pure liquids have a characteristic vapor pressure in equilibrium with the liquid phase, the partial pressure of which is dependent on temperature. Solutions, however, have a lower vapor pressure than the pure solvent has, and the amount of lowering is dependent on the fraction of solute particles, as long as the solute itself does not have a significant vapor pressure (the term *nonvolatile* is used to describe such solutes). This colligative property is called **vapor pressure depression** (*The decrease of a solution’s vapor pressure because of the presence of a solute.*) (or *lowering*). The actual vapor pressure of the solution can be calculated as follows:

$$
{P}_{\,\text{soln}}={\chi{}}_{\,\text{solv}}\,{P}_{\,\text{solv}}^{*}
$$

where *P*<sub>soln</sub> is the vapor pressure of the solution, χ<sub>solv</sub> is the mole fraction of the solvent particles, and ${P}_{\text{solv}}^{*}$ is the vapor pressure of the pure solvent at that temperature (which is data that must be provided). This equation is known as **Raoult’s law** (*The mathematical formula for calculating the vapor pressure of a solution.*) (the approximate pronunciation is *rah-OOLT*). Vapor pressure depression is rationalized by presuming that solute particles take positions at the surface in place of solvent particles, so not as many solvent particles can evaporate.

```{exercise}
:label: ex:ball-ch11-s05-n03

**Example 16**

A solution is made by mixing 12.0 g of C<sub>10</sub>H<sub>8</sub> in 45.0 g of C<sub>6</sub>H<sub>6</sub>. If the vapor pressure of pure C<sub>6</sub>H<sub>6</sub> is 95.3 torr, what is the vapor pressure of the solution?
```

```{solution} ex:ball-ch11-s05-n03
:label: sol:ball-ch11-s05-n03
:class: dropdown

This is the same solution that was in Example 15, but here we need the mole fraction of C<sub>6</sub>H<sub>6</sub>. The number of moles of C<sub>10</sub>H<sub>8</sub> is as follows:

$$
12.0{\text{ g C}}_{\text{10}}{\text{H}}_{\text{8}}\times{}\frac{{\text{1 mol C}}_{\text{10}}{\text{H}}_{\text{8}}}{128.18{\text{ g C}}_{\text{10}}{\text{H}}_{\text{8}}}=0.0936{\text{ mol C}}_{\text{10}}{\text{H}}_{\text{8}}
$$

The number of moles of C<sub>6</sub>H<sub>6</sub> is as follows:

$$
45.0{\text{ g C}}_{\text{6}}{\text{H}}_{\text{6}}\times{}\frac{{\text{1 mol C}}_{\text{6}}{\text{H}}_{\text{6}}}{78.12{\text{ g C}}_{\text{6}}{\text{H}}_{\text{6}}}=0.576{\text{ mol C}}_{\text{6}}{\text{H}}_{\text{6}}
$$

So the total number of moles is

$\text{0.0936 mol + 0.576 mol = 0.670 mol}$

Now we can calculate the mole fraction of C<sub>6</sub>H<sub>6</sub>:

$$
{\chi{}}_{{\text{C}}_{6}{\text{H}}_{6}}=\frac{0.576\text{ mol}}{0.670\text{ mol}}=0.860
$$

(The mole fraction of C<sub>10</sub>H<sub>8</sub> calculated in Example 15 plus the mole fraction of C<sub>6</sub>H<sub>6</sub> equals 1, which is mathematically required by the definition of mole fraction.) Now we can use Raoult’s law to determine the vapor pressure in equilibrium with the solution:

$P_{\text{soln}}\text{ = (0.860)(95.3 torr) = 82.0 torr}$

The solution has a lower vapor pressure than the pure solvent.
```

```{exercise}
:label: ex:ball-ch11-s05-n03-ty2

**Test Yourself**

A solution is made by mixing 33.8 g of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> in 50.0 g of H<sub>2</sub>O. If the vapor pressure of pure water is 25.7 torr, what is the vapor pressure of the solution?
```

```{solution} ex:ball-ch11-s05-n03-ty2
:label: sol:ball-ch11-s05-n03-ty2
:class: dropdown

24.1 torr
```

Two colligative properties are related to solution concentration as expressed in molality. As a review, recall the definition of molality:

$$
\text{molality}=\frac{\text{moles solute}}{\text{kilograms solvent}}
$$

Because the vapor pressure of a solution with a nonvolatile solute is depressed compared to that of the pure solvent, it requires a higher temperature for the solution’s vapor pressure to reach 1.00 atm (760 torr). Recall that this is the definition of the normal boiling point: the temperature at which the vapor pressure of the liquid equals 1.00 atm. As such, the normal boiling point of the solution is higher than that of the pure solvent. This property is called **boiling point elevation** (*The increase of a solution’s boiling point because of the presence of solute.*).

The change in boiling point (Δ*T*<sub>b</sub>) is easily calculated:

$$
\Delta{}T_{\text{b}}\text{ = }\mathit{mK}_{\text{b}}
$$

where *m* is the molality of the solution and *K*<sub>b</sub> is called the **boiling point elevation constant** (*The constant that relates the molality concentration of a solution and its boiling point change.*), which is a characteristic of the solvent. Several boiling point elevation constants (as well as boiling point temperatures) are listed in {ref}`Table 11.3 "Boiling Point Data for Various Liquids" <tbl:ch11:s05:t01>`.

```{table} Boiling Point Data for Various Liquids
:label: tbl:ch11:s05:t01

| Liquid | Boiling Point (°C) | *K*<sub>b</sub> (°C/*m*) |
| --- | --- | --- |
| HC<sub>2</sub>H<sub>3</sub>O<sub>2</sub> | 117.90 | 3.07 |
| C<sub>6</sub>H<sub>6</sub> | 80.10 | 2.53 |
| CCl<sub>4</sub> | 76.8 | 4.95 |
| H<sub>2</sub>O | 100.00 | 0.512 |
```

Remember that what is initially calculated is the *change* in boiling point temperature, not the new boiling point temperature. Once the change in boiling point temperature is calculated, it must be added to the boiling point of the pure solvent—because boiling points are always elevated—to get the boiling point of the solution.

```{exercise}
:label: ex:ball-ch11-s05-n04

**Example 17**

What is the boiling point of a 2.50 *m* solution of C<sub>6</sub>H<sub>4</sub>Cl<sub>2</sub> in CCl<sub>4</sub>? Assume that C<sub>6</sub>H<sub>4</sub>Cl<sub>2</sub> is not volatile.
```

```{solution} ex:ball-ch11-s05-n04
:label: sol:ball-ch11-s05-n04
:class: dropdown

Using the equation for the boiling point elevation,

$\Delta{}T_{\text{b}}\text{ = (2.50 }m\text{)(4.95}^{\circ}\text{C/}m\text{) = 12.4}^{\circ}\text{C}$

Note how the molality units have canceled. However, we are not finished. We have calculated the change in the boiling point temperature, not the final boiling point temperature. If the boiling point goes up by 12.4°C, we need to add this to the normal boiling point of CCl<sub>4</sub> to get the new boiling point of the solution:

$T_{\text{BP}}\text{ = 76.8}^{\circ}\text{C + 12.4}^{\circ}\text{C = 89.2}^{\circ}\text{C}$

The boiling point of the solution is predicted to be 89.2°C.
```

```{exercise}
:label: ex:ball-ch11-s05-n04-ty2

**Test Yourself**

What is the boiling point of a 6.95 *m* solution of C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> in H<sub>2</sub>O?
```

```{solution} ex:ball-ch11-s05-n04-ty2
:label: sol:ball-ch11-s05-n04-ty2
:class: dropdown

103.6°C
```

The boiling point of a solution is higher than the boiling point of the pure solvent, but the opposite occurs with the freezing point. The freezing point of a solution is lower than the freezing point of the pure solvent. Think of this by assuming that solute particles interfere with solvent particles coming together to make a solid, so it takes a lower temperature to get the solvent particles to solidify. This is called **freezing point depression** (*The decrease of a solution’s freezing point because of the presence of solute.*).

The equation to calculate the change in the freezing point for a solution is similar to the equation for the boiling point elevation:

$$
\Delta{}T_{\text{f}}\text{ = }\mathit{mK}_{\text{f}}
$$

where *m* is the molality of the solution and *K*<sub>f</sub> is called the **freezing point depression constant** (*The constant that relates the molality concentration of a solution and its freezing point change.*), which is also a characteristic of the solvent. Several freezing point depression constants (as well as freezing point temperatures) are listed in {ref}`Table 11.4 "Freezing Point Data for Various Liquids" <tbl:ch11:s05:t02>`.

```{table} Freezing Point Data for Various Liquids
:label: tbl:ch11:s05:t02

| Liquid | Freezing Point (°C) | *K*<sub>f</sub> (°C/*m*) |
| --- | --- | --- |
| HC<sub>2</sub>H<sub>3</sub>O<sub>2</sub> | 16.60 | 3.90 |
| C<sub>6</sub>H<sub>6</sub> | 5.51 | 4.90 |
| C<sub>6</sub>H<sub>12</sub> | 6.4 | 20.2 |
| C<sub>10</sub>H<sub>8</sub> | 80.2 | 6.8 |
| H<sub>2</sub>O | 0.00 | 1.86 |
```

Remember that this equation calculates the change in the freezing point, not the new freezing point. What is calculated needs to be subtracted from the normal freezing point of the solvent because freezing points always go down.

```{exercise}
:label: ex:ball-ch11-s05-n05

**Example 18**

What is the freezing point of a 1.77 *m* solution of CBr<sub>4</sub> in C<sub>6</sub>H<sub>6</sub>?
```

```{solution} ex:ball-ch11-s05-n05
:label: sol:ball-ch11-s05-n05
:class: dropdown

We use the equation to calculate the change in the freezing point and then subtract this number from the normal freezing point of C<sub>6</sub>H<sub>6</sub> to get the freezing point of the solution:

$\Delta{}T_{\text{f}}\text{ = (1.77 }m\text{)(4.90}^{\circ}\text{C/}m\text{) = 8.67}^{\circ}\text{C}$

Now we subtract this number from the normal freezing point of C<sub>6</sub>H<sub>6</sub>, which is 5.51°C:

$\text{5.51 }-\text{ 8.67 = }-\text{3.16}^{\circ}\text{C}$

The freezing point of the solution is −3.16°C.
```

```{exercise}
:label: ex:ball-ch11-s05-n05-ty2

**Test Yourself**

What is the freezing point of a 3.05 *m* solution of CBr<sub>4</sub> in C<sub>10</sub>H<sub>8</sub>?
```

```{solution} ex:ball-ch11-s05-n05-ty2
:label: sol:ball-ch11-s05-n05-ty2
:class: dropdown

59.5°C
```

Freezing point depression is one colligative property we use in everyday life. Many antifreezes used in automobile radiators use solutions that have a lower freezing point than normal so that automobile engines can operate at subfreezing temperatures. We also take advantage of freezing point depression when we sprinkle various compounds on ice to thaw it in the winter for safety ({ref}`Figure 11.2 "Salt and Safety" <fig:ch11:s05:f01>`). The compounds make solutions that have a lower freezing point, so rather than forming slippery ice, any ice is liquefied and runs off, leaving a safer pavement behind.

```{figure} ../images/restored/fig-11-2.avif
:label: fig:ch11:s05:f01
:enumerator: 11.2
:alt: Road-salt trucks inside a storage building containing piles of salt.
:align: center
:width: 70%

**Salt and Safety.** Trucks stand in a road-salt storage facility. Salt spread on icy roads dissolves in water and lowers the freezing point of the resulting solution.

Credits: [RoadSaltTrucks — James LeWorm](https://commons.wikimedia.org/wiki/File:RoadSaltTrucks.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). Images resized for the web.
```

Before we introduce the final colligative property, we need to present a new concept. A **semipermeable membrane** (*A thin membrane that will pass certain small molecules but not others.*) is a thin membrane that will pass certain small molecules but not others. A thin sheet of cellophane, for example, acts as a semipermeable membrane.

Consider the system in {ref}`Figure 11.3 "Osmosis" <fig:ch11:s05:f02>`a. A semipermeable membrane separates two solutions having the different concentrations marked. Curiously, this situation is not stable; there is a tendency for water molecules to move from the dilute side (on the left) to the concentrated side (on the right) until the concentrations are equalized, as in {ref}`Figure 11.3 "Osmosis" <fig:ch11:s05:f02>`b. This tendency is called **osmosis** (*The tendency of solvent molecules to pass through a semipermeable membrane due to concentration differences.*). In osmosis, the solute remains in its original side of the system; only solvent molecules move through the semipermeable membrane. In the end, the two sides of the system will have different volumes. Because a column of liquid exerts a pressure, there is a pressure difference Π on the two sides of the system that is proportional to the height of the taller column. This pressure difference is called the **osmotic pressure** (*The tendency of a solution to pass solvent through a semipermeable membrane due to concentration differences.*), which is a colligative property.

```{figure} ../images/figures/85800bd703d1b92193b00029117c372c.avif
:label: fig:ch11:s05:f02
:alt: "Osmosis. (a) Two solutions of differing concentrations are placed on either side of a semipermeable membrane. (b) When osmosis occurs, solvent molecules selectively pass through the membrane from the dilute solution to the concentrated solution, diluting it until the two concentrations are the same. The pressure exerted by the different height of the solution on the right is called the osmotic pressure."
:align: center
:width: 85%

Osmosis. (a) Two solutions of differing concentrations are placed on either side of a semipermeable membrane. (b) When osmosis occurs, solvent molecules selectively pass through the membrane from the dilute solution to the concentrated solution, diluting it until the two concentrations are the same. The pressure exerted by the different height of the solution on the right is called the osmotic pressure.
```

The osmotic pressure of a solution is easy to calculate:

$$
\Pi{}\text{ = }\mathit{MRT}
$$

where Π is the osmotic pressure of a solution, *M* is the molarity of the solution, *R* is the ideal gas law constant, and *T* is the absolute temperature. This equation is reminiscent of the ideal gas law we considered in {ref}`Chapter 6 "Gases" <ch:ch06>`.

```{exercise}
:label: ex:ball-ch11-s05-n06

**Example 19**

What is the osmotic pressure of a 0.333 M solution of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> at 25°C?
```

```{solution} ex:ball-ch11-s05-n06
:label: sol:ball-ch11-s05-n06
:class: dropdown

First we need to convert our temperature to kelvins:

$T\text{ = 25 + 273 = 298 K}$

Now we can substitute into the equation for osmotic pressure, recalling the value for *R*:

$$
\Pi{}=(0.333\,\text{M})(0.08205\,\frac{\text{L}\cdot{}\text{atm}}{\text{mol}\cdot{}\text{K}})(298\,\text{K)}
$$

The units may not make sense until we realize that molarity is defined as moles per liter:

$$
\Pi{}=(0.333\,\frac{\text{mol}}{\text{L}})(0.08205\,\frac{\text{L}\cdot{}\text{atm}}{\text{mol}\cdot{}\text{K}})(298\,\text{K)}
$$

Now we see that the moles, liters, and kelvins cancel, leaving atmospheres, which is a unit of pressure. Solving,

$\Pi{}\text{ = 8.14 atm}$

This is a substantial pressure! It is the equivalent of a column of water 84 m tall.
```

```{exercise}
:label: ex:ball-ch11-s05-n06-ty2

**Test Yourself**

What is the osmotic pressure of a 0.0522 M solution of C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> at 55°C?
```

```{solution} ex:ball-ch11-s05-n06-ty2
:label: sol:ball-ch11-s05-n06-ty2
:class: dropdown

1.40 atm
```

Osmotic pressure is important in biological systems because cell walls are semipermeable membranes. In particular, when a person is receiving intravenous (IV) fluids, the osmotic pressure of the fluid needs to be approximately the same as blood serum; otherwise bad things can happen. {ref}`Figure 11.4 "Osmotic Pressure and Red Blood Cells" <fig:ch11:s05:f03>` shows three red blood cells: {ref}`Figure 11.4 "Osmotic Pressure and Red Blood Cells" <fig:ch11:s05:f03>`a shows a healthy red blood cell. {ref}`Figure 11.4 "Osmotic Pressure and Red Blood Cells" <fig:ch11:s05:f03>`b shows a red blood cell that has been exposed to a lower concentration than normal blood serum (a so-called *hypotonic* solution); the cell has plumped up as solvent moves into the cell to dilute the solutes inside. {ref}`Figure 11.4 "Osmotic Pressure and Red Blood Cells" <fig:ch11:s05:f03>`c shows a red blood cell exposed to a higher concentration than normal blood serum (*hypertonic*); water leaves the red blood cell, so it collapses onto itself. Only when the solutions inside and outside the cell are the same (*isotonic*) will the red blood cell be able to do its job.

```{figure} ../images/figures/14b809148313969eaab10590b166ea70.avif
:label: fig:ch11:s05:f03
:alt: "Osmotic Pressure and Red Blood Cells. (a) This is what a normal red blood cell looks like. (b) When a red blood cell is exposed to a hypotonic solution, solvent goes through the cell membrane and dilutes the inside of the cell. (c) When a red blood cell is exposed to a hypertonic solution, solvent goes from the cell to the surrounding solution, diluting the hypertonic solution and collapsing the cell. Neither of these last two cases is desirable, so IV solutions must be isotonic with blood serum to not cause deleterious effects."
:align: center
:width: 85%

Osmotic Pressure and Red Blood Cells. (a) This is what a normal red blood cell looks like. (b) When a red blood cell is exposed to a hypotonic solution, solvent goes through the cell membrane and dilutes the inside of the cell. (c) When a red blood cell is exposed to a hypertonic solution, solvent goes from the cell to the surrounding solution, diluting the hypertonic solution and collapsing the cell. Neither of these last two cases is desirable, so IV solutions must be isotonic with blood serum to not cause deleterious effects.
```

Osmotic pressure is also the reason you should not drink seawater if you’re stranded in a lifeboat on an ocean; seawater has a higher osmotic pressure than most of the fluids in your body. You *can* drink the water, but ingesting it will pull water out of your cells as osmosis works to dilute the seawater. Ironically, your cells will die of thirst, and you will also die. (It is OK to drink the water if you are stranded on a body of freshwater, at least from an osmotic pressure perspective.) Osmotic pressure is also thought to be important—in addition to capillary action—in getting water to the tops of tall trees.

(review-11-s05-takeaway)=
## Review

```{important} Key Takeaways

- Colligative properties depend only on the number of dissolved particles (that is, the concentration), not their identity.
- Raoult’s law is concerned with the vapor pressure depression of solutions.
- The boiling points of solutions are always higher, and the freezing points of solutions are always lower, than those of the pure solvent.
- Osmotic pressure is caused by concentration differences between solutions separated by a semipermeable membrane and is an important biological issue.
```

(review-11-s05)=
## Exercises

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa01

**Exercise 1.**

What are the three colligative properties that involve phase changes?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa01
:label: sol:ball-ch11-s05-qs01-qd01-qa01
:class: dropdown

boiling point elevation, freezing point depression, vapor pressure depression
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa02

**Exercise 2.**

Which colligative property does not involve a phase change? Give an example of its importance.
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa03

**Exercise 3.**

If 45.0 g of C<sub>6</sub>H<sub>6</sub> and 60.0 g of C<sub>6</sub>H<sub>5</sub>CH<sub>3</sub> are mixed together, what is the mole fraction of each component?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa03
:label: sol:ball-ch11-s05-qs01-qd01-qa03
:class: dropdown

mole fraction C<sub>6</sub>H<sub>6</sub>: 0.469; mole fraction C<sub>6</sub>H<sub>5</sub>CH<sub>3</sub>: 0.531
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa04

**Exercise 4.**

If 125 g of N<sub>2</sub> are mixed with 175 g of O<sub>2</sub>, what is the mole fraction of each component?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa05

**Exercise 5.**

If 36.5 g of NaCl are mixed with 63.5 g of H<sub>2</sub>O, what is the mole fraction of each component?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa05
:label: sol:ball-ch11-s05-qs01-qd01-qa05
:class: dropdown

mole fraction NaCl: 0.157; mole fraction H<sub>2</sub>O: 0.843
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa06

**Exercise 6.**

An alloy of stainless steel is prepared from 75.4 g of Fe, 12.6 g of Cr, and 10.8 g of C. What is the mole fraction of each component?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa07

**Exercise 7.**

A solution is made by mixing 12.0 g of C<sub>10</sub>H<sub>8</sub> in 45.0 g of C<sub>6</sub>H<sub>6</sub>. If the vapor pressure of pure C<sub>6</sub>H<sub>6</sub> is 76.5 torr at a particular temperature, what is the vapor pressure of the solution at the same temperature?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa07
:label: sol:ball-ch11-s05-qs01-qd01-qa07
:class: dropdown

65.8 torr
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa08

**Exercise 8.**

A solution is made by mixing 43.9 g of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> in 100.0 g of H<sub>2</sub>O. If the vapor pressure of pure water is 26.5 torr at a particular temperature, what is the vapor pressure of the solution at the same temperature?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa09

**Exercise 9.**

At 300°C, the vapor pressure of Hg is 32.97 torr. If 0.775 g of Au were dissolved into 3.77 g of Hg, what would be the vapor pressure of the solution?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa09
:label: sol:ball-ch11-s05-qs01-qd01-qa09
:class: dropdown

27.26 torr
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa10

**Exercise 10.**

At 300°C, the vapor pressure of Hg is 32.97 torr. What mass of Au would have to be dissolved in 5.00 g of Hg to lower its vapor pressure to 25.00 torr?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa11

**Exercise 11.**

If 25.0 g of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> are dissolved in 100.0 g of H<sub>2</sub>O, what is the boiling point of this solution?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa11
:label: sol:ball-ch11-s05-qs01-qd01-qa11
:class: dropdown

100.71°C
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa12

**Exercise 12.**

If 123 g of C<sub>10</sub>H<sub>16</sub>O are dissolved in 355 g of C<sub>6</sub>H<sub>6</sub>, what is the boiling point of this solution?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa13

**Exercise 13.**

If 1 mol of solid CBr<sub>4</sub> is mixed with 2 mol of CCl<sub>4</sub>, what is the boiling point of this solution?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa13
:label: sol:ball-ch11-s05-qs01-qd01-qa13
:class: dropdown

92.9°C
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa14

**Exercise 14.**

A solution of C<sub>2</sub>H<sub>2</sub>O<sub>4</sub> in CH<sub>3</sub>COOH has a boiling point of 123.40°C. What is the molality of the solution?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa15

**Exercise 15.**

If 123 g of C<sub>10</sub>H<sub>16</sub>O are dissolved in 355 g of C<sub>6</sub>H<sub>6</sub>, what is the freezing point of this solution?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa15
:label: sol:ball-ch11-s05-qs01-qd01-qa15
:class: dropdown

−5.65°C
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa16

**Exercise 16.**

If 25.0 g of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> are dissolved in 100.0 g of H<sub>2</sub>O, what is the freezing point of this solution?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa17

**Exercise 17.**

C<sub>8</sub>H<sub>17</sub>OH is a nonvolatile solid that dissolves in C<sub>6</sub>H<sub>12</sub>. If 7.22 g of C<sub>8</sub>H<sub>17</sub>OH is dissolved in 45.3 g of C<sub>6</sub>H<sub>12</sub>, what is the freezing point of this solution?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa17
:label: sol:ball-ch11-s05-qs01-qd01-qa17
:class: dropdown

−18.3°C
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa18

**Exercise 18.**

A solution of C<sub>2</sub>H<sub>2</sub>O<sub>4</sub> in CH<sub>3</sub>COOH has a freezing point of 10.00°C. What is the molality of the solution?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa19

**Exercise 19.**

If 25.0 g of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> are dissolved in H<sub>2</sub>O to make 0.100 L of solution, what is the osmotic pressure of this solution at 25°C?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa19
:label: sol:ball-ch11-s05-qs01-qd01-qa19
:class: dropdown

33.9 atm
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa20

**Exercise 20.**

If 2.33 g of C<sub>27</sub>H<sub>46</sub>O are dissolved in liquid CS<sub>2</sub> to make 50.00 mL of solution, what is the osmotic pressure of this solution at 298 K?
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa21

**Exercise 21.**

At 298 K, what concentration of solution is needed to have an osmotic pressure of 1.00 atm?
```

```{solution} ex:ball-ch11-s05-qs01-qd01-qa21
:label: sol:ball-ch11-s05-qs01-qd01-qa21
:class: dropdown

0.0409 M
```

```{exercise}
:label: ex:ball-ch11-s05-qs01-qd01-qa22

**Exercise 22.**

The osmotic pressure of blood is about 7.65 atm at 37°C. What is the approximate concentration of dissolved solutes in blood? (There are many different solutes in blood, so the answer is indeed an approximation.)
```
