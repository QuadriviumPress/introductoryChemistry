---
downloads:
  - file: ../exports/ch-05.pdf
    title: Download chapter PDF
    static: true
title: "5.4 Mole-Mass and Mass-Mass Calculations"
---

(sec:ch05:s04)=

# 5.4 Mole-Mass and Mass-Mass Calculations

[Key Takeaways](#review-05-s04-takeaway) · [Exercises](#review-05-s04)

```{note} Learning Objectives

1. From a given number of moles of a substance, calculate the mass of another substance involved using the balanced chemical equation.
2. From a given mass of a substance, calculate the moles of another substance involved using the balanced chemical equation.
3. From a given mass of a substance, calculate the mass of another substance involved using the balanced chemical equation.
```

Mole-mole calculations are not the only type of calculations that can be performed using balanced chemical equations. Recall that the molar mass can be determined from a chemical formula and used as a conversion factor. We can add that conversion factor as another step in a calculation to make a **mole-mass calculation** (*A calculation in which you start with a given number of moles of a substance and calculate the mass of another substance involved in the chemical equation, or vice versa.*), where we start with a given number of moles of a substance and calculate the mass of another substance involved in the chemical equation, or vice versa.

For example, suppose we have the balanced chemical equation

$$
\text{2Al + 3Cl}_{2}\text{ }\rightarrow{}\text{ 2AlCl}_{3}
$$

Suppose we know we have 123.2 g of Cl<sub>2</sub>. How can we determine how many moles of AlCl<sub>3</sub> we will get when the reaction is complete? First and foremost, *chemical equations are not balanced in terms of grams; they are balanced in terms of moles*. So to use the balanced chemical equation to relate an amount of Cl<sub>2</sub> to an amount of AlCl<sub>3</sub>, we need to convert the given amount of Cl<sub>2</sub> into moles. We know how to do this by simply using the molar mass of Cl<sub>2</sub> as a conversion factor. The molar mass of Cl<sub>2</sub> (which we get from the atomic mass of Cl from the periodic table) is 70.90 g/mol. We must invert this fraction so that the units cancel properly:

$$
\text{123}\text{.2}{\text{ g Cl}}_{2}\,\times{}\,\frac{1{\text{ mol Cl}}_{2}}{70.90{\text{ g Cl}}_{2}}=1.738{\text{ mol Cl}}_{2}
$$

Now that we have the quantity in moles, we can use the balanced chemical equation to construct a conversion factor that relates the number of moles of Cl<sub>2</sub> to the number of moles of AlCl<sub>3</sub>. The numbers in the conversion factor come from the coefficients in the balanced chemical equation:

$$
\frac{{\text{2 mol AlCl}}_{3}}{{\text{3 mol Cl}}_{2}}
$$

Using this conversion factor with the molar quantity we calculated above, we get

$$
1.738{\text{ mol Cl}}_{2}\,\times{}\,\frac{2{\text{ mol AlCl}}_{3}}{\text{3}{\text{ mol Cl}}_{2}}=1.159{\text{ mol AlCl}}_{3}
$$

So, we will get 1.159 mol of AlCl<sub>3</sub> if we react 123.2 g of Cl<sub>2</sub>.

In this last example, we did the calculation in two steps. However, it is mathematically equivalent to perform the two calculations sequentially on one line:

$$
\text{123}\text{.2}{\text{ g Cl}}_{2}\,\times{}\,\frac{1{\text{ mol Cl}}_{2}}{70.90{\text{ g Cl}}_{2}}\,\times{}\,\frac{2{\text{ mol AlCl}}_{3}}{3{\text{ mol Cl}}_{2}}=1.159{\text{ mol AlCl}}_{3}
$$

The units still cancel appropriately, and we get the same numerical answer in the end. Sometimes the answer may be slightly different from the one obtained by doing it one step at a time because of rounding of the intermediate answers, but the final answers should be effectively the same.

```{exercise}
:label: ex:ball-ch05-s04-n02

**Example 10**

How many moles of HCl will be produced when 249 g of AlCl<sub>3</sub> are reacted according to this chemical equation?

$\text{2AlCl}_{3}\text{ + 3H}_{2}\text{O(}\ell{}\text{) }\rightarrow{}\text{ Al}_{2}\text{O}_{3}\text{ + 6HCl(g)}$
```

```{solution} ex:ball-ch05-s04-n02
:label: sol:ball-ch05-s04-n02
:class: dropdown

We will do this in two steps: convert the mass of AlCl<sub>3</sub> to moles and then use the balanced chemical equation to find the number of moles of HCl formed. The molar mass of AlCl<sub>3</sub> is 133.33 g/mol, which we have to invert to get the appropriate conversion factor:

$$
\text{249}{\text{ g AlCl}}_{3}\,\times{}\,\frac{1{\text{ mol AlCl}}_{3}}{\text{133}\text{.33}{\text{ g AlCl}}_{3}}=1.87{\text{ mol AlCl}}_{3}
$$

Now we can use this quantity to determine the number of moles of HCl that will form. From the balanced chemical equation, we construct a conversion factor between the number of moles of AlCl<sub>3</sub> and the number of moles of HCl:

$$
\frac{\text{6 mol HCl}}{{\text{2 mol AlCl}}_{3}}
$$

Applying this conversion factor to the quantity of AlCl<sub>3</sub>, we get

$$
\text{1}\text{.87}{\text{ mol AlCl}}_{3}\,\times{}\,\frac{\text{6 mol HCl}}{\text{2}{\text{ mol AlCl}}_{3}}=5.61\text{ mol HCl}
$$

Alternatively, we could have done this in one line:

$$
\text{249}{\text{ g AlCl}}_{3}\,\times{}\,\frac{1\,{\text{ mol AlCl}}_{3}}{\text{133}\text{.33}{\text{ g AlCl}}_{3}}\,\times{}\,\frac{\text{6 mol HCl}}{\text{2}{\text{ mol AlCl}}_{3}}=5.60\text{ mol HCl}
$$

The last digit in our final answer is slightly different because of rounding differences, but the answer is essentially the same.
```

```{exercise}
:label: ex:ball-ch05-s04-n02-ty2

**Test Yourself**

How many moles of Al<sub>2</sub>O<sub>3</sub> will be produced when 23.9 g of H<sub>2</sub>O are reacted according to this chemical equation?

$\text{2AlCl}_{3}\text{ + 3H}_{2}\text{O(}\ell{}\text{) }\rightarrow{}\text{ Al}_{2}\text{O}_{3}\text{ + 6HCl(g)}$
```

```{solution} ex:ball-ch05-s04-n02-ty2
:label: sol:ball-ch05-s04-n02-ty2
:class: dropdown

0.442 mol
```

A variation of the mole-mass calculation is to start with an amount in moles and then determine an amount of another substance in grams. The steps are the same but are performed in reverse order.

```{exercise}
:label: ex:ball-ch05-s04-n03

**Example 11**

How many grams of NH<sub>3</sub> will be produced when 33.9 mol of H<sub>2</sub> are reacted according to this chemical equation?

$\text{N}_{2}\text{(g) + 3H}_{2}\text{(g) }\rightarrow{}\text{ 2NH}_{3}\text{(g)}$
```

```{solution} ex:ball-ch05-s04-n03
:label: sol:ball-ch05-s04-n03
:class: dropdown

The conversions are the same, but they are applied in a different order. Start by using the balanced chemical equation to convert to moles of another substance and then use its molar mass to determine the mass of the final substance. In two steps, we have

$$
\text{33}\text{.9}{\text{ mol H}}_{2}\,\times{}\,\frac{2{\text{ mol NH}}_{3}}{3{\text{ mol H}}_{2}}=22.6{\text{ mol NH}}_{3}
$$

Now, using the molar mass of NH<sub>3</sub>, which is 17.03 g/mol, we get

$$
\text{22}\text{.6}{\text{ mol NH}}_{3}\,\times{}\,\frac{17.03{\text{ g NH}}_{3}}{1{\text{ mol NH}}_{3}}=385{\text{ g NH}}_{3}
$$
```

```{exercise}
:label: ex:ball-ch05-s04-n03-ty2

**Test Yourself**

How many grams of N<sub>2</sub> are needed to produce 2.17 mol of NH<sub>3</sub> when reacted according to this chemical equation?

$\text{N}_{2}\text{(g) + 3H}_{2}\text{(g) }\rightarrow{}\text{ 2NH}_{3}\text{(g)}$
```

```{solution} ex:ball-ch05-s04-n03-ty2
:label: sol:ball-ch05-s04-n03-ty2
:class: dropdown

30.4 g (Note: here we go from a product to a reactant, showing that mole-mass problems can begin and end with any substance in the chemical equation.)
```

It should be a trivial task now to extend the calculations to **mass-mass calculations** (*A calculation in which you start with a given mass of a substance and calculate the mass of another substance involved in the chemical equation.*), in which we start with a mass of some substance and end with the mass of another substance in the chemical reaction. For this type of calculation, the molar masses of two different substances must be used—be sure to keep track of which is which. Again, however, it is important to emphasize that before the balanced chemical reaction is used, the mass quantity must first be converted to moles. Then the coefficients of the balanced chemical reaction can be used to convert to moles of another substance, which can then be converted to a mass.

For example, let us determine the number of grams of SO<sub>3</sub> that can be produced by the reaction of 45.3 g of SO<sub>2</sub> and O<sub>2</sub>:

$$
\text{2SO}_{2}\text{(g) + O}_{2}\text{(g) }\rightarrow{}\text{ 2SO}_{3}\text{(g)}
$$

First, we convert the given amount, 45.3 g of SO<sub>2</sub>, to moles of SO<sub>2</sub> using its molar mass (64.06 g/mol):

$$
\text{45}\text{.3}{\text{ g SO}}_{2}\,\times{}\,\frac{{\text{1 mol SO}}_{2}}{\text{64}\text{.06}{\text{ g SO}}_{2}}=0.707{\text{ mol SO}}_{2}
$$

Second, we use the balanced chemical reaction to convert from moles of SO<sub>2</sub> to moles of SO<sub>3</sub>:

$$
\text{0}\text{.707}{\text{ mol SO}}_{2}\,\times{}\,\frac{{\text{2 mol SO}}_{3}}{\text{2}{\text{ mol SO}}_{2}}=\text{0}{\text{.707 mol SO}}_{3}
$$

Finally, we use the molar mass of SO<sub>3</sub> (80.06 g/mol) to convert to the mass of SO<sub>3</sub>:

$$
\text{0}\text{.707}{\text{ mol SO}}_{3}\,\times{}\,\frac{\text{80}{\text{.06 g SO}}_{3}}{1{\text{ mol SO}}_{3}}=\text{56}{\text{.6 g SO}}_{3}
$$

We can also perform all three steps sequentially, writing them on one line as

$$
\text{45}\text{.3}{\text{ g SO}}_{2}\,\times{}\,\frac{\text{1}{\text{ mol SO}}_{2}}{\text{64}\text{.06 }{\text{ g SO}}_{2}}\,\times{}\,\frac{\text{2}{\text{ mol SO}}_{3}}{\text{2}{\text{ mol SO}}_{2}}\,\times{}\,\frac{\text{80}{\text{.06 g SO}}_{3}}{1{\text{ mol SO}}_{3}}=\text{56}{\text{.6 g SO}}_{3}
$$

We get the same answer. Note how the initial and all the intermediate units cancel, leaving grams of SO<sub>3</sub>, which is what we are looking for, as our final answer.

```{exercise}
:label: ex:ball-ch05-s04-n04

**Example 12**

What mass of Mg will be produced when 86.4 g of K are reacted?

$\text{MgCl}_{2}\text{(s) + 2K(s) }\rightarrow{}\text{ Mg(s) + 2KCl(s)}$
```

```{solution} ex:ball-ch05-s04-n04
:label: sol:ball-ch05-s04-n04
:class: dropdown

We will simply follow the steps

$\text{mass K }\rightarrow{}\text{ mol K }\rightarrow{}\text{ mol Mg }\rightarrow{}\text{ mass Mg}$

In addition to the balanced chemical equation, we need the molar masses of K (39.09 g/mol) and Mg (24.31 g/mol). In one line,

$$
\text{86}\text{.4}\text{ g K}\,\times{}\,\frac{\text{1}\text{ mol K}}{39.09\text{ g K}}\,\times{}\,\frac{1\text{ mol Mg}}{\text{2}\text{ mol K}}\times{}\frac{\text{24}\text{.31 g Mg}}{\text{1}\text{ mol Mg}}=26.87\text{ g Mg}
$$
```

```{exercise}
:label: ex:ball-ch05-s04-n04-ty2

**Test Yourself**

What mass of H<sub>2</sub> will be produced when 122 g of Zn are reacted?

$\text{Zn(s) + 2HCl(aq) }\rightarrow{}\text{ ZnCl}_{2}\text{(aq) + H}_{2}\text{(g)}$
```

```{solution} ex:ball-ch05-s04-n04-ty2
:label: sol:ball-ch05-s04-n04-ty2
:class: dropdown

3.77 g
```

(review-05-s04-takeaway)=
## Review

```{important} Key Takeaways

- Mole quantities of one substance can be related to mass quantities using a balanced chemical equation.
- Mass quantities of one substance can be related to mass quantities using a balanced chemical equation.
- In all cases, quantities of a substance must be converted to moles before the balanced chemical equation can be used to convert to moles of another substance.
```

(review-05-s04)=
## Exercises

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa01

**Exercise 1.**

What mass of CO<sub>2</sub> is produced by the combustion of 1.00 mol of CH<sub>4</sub>?

$\text{CH}_{4}\text{(g) + 2O}_{2}\text{(g) }\rightarrow{}\text{ CO}_{2}\text{(g) + 2H}_{2}\text{O(}\ell{}\text{)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa01
:label: sol:ball-ch05-s04-qs01-qd01-qa01
:class: dropdown

44.0 g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa02

**Exercise 2.**

What mass of H<sub>2</sub>O is produced by the combustion of 1.00 mol of CH<sub>4</sub>?

$\text{CH}_{4}\text{(g) + 2O}_{2}\text{(g) }\rightarrow{}\text{ CO}_{2}\text{(g) + 2H}_{2}\text{O(}\ell{}\text{)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa03

**Exercise 3.**

What mass of HgO is required to produce 0.692 mol of O<sub>2</sub>?

$\text{2HgO(s) }\rightarrow{}\text{ 2Hg(}\ell{}\text{) + O}_{2}\text{(g)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa03
:label: sol:ball-ch05-s04-qs01-qd01-qa03
:class: dropdown

3.00 × 10<sup>2</sup> g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa04

**Exercise 4.**

What mass of NaHCO<sub>3</sub> is needed to produce 2.659 mol of CO<sub>2</sub>?

$\text{2NaHCO}_{3}\text{(s) }\rightarrow{}\text{ Na}_{2}\text{CO}_{3}\text{(s) + H}_{2}\text{O(}\ell{}\text{) + CO}_{2}\text{(g)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa05

**Exercise 5.**

How many moles of Al can be produced from 10.87 g of Ag?

$\text{Al(NO}_{3}\text{) }_{3}\text{(s) + 3Ag }\rightarrow{}\text{ Al + 3AgNO}_{3}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa05
:label: sol:ball-ch05-s04-qs01-qd01-qa05
:class: dropdown

0.0336 mol
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa06

**Exercise 6.**

How many moles of HCl can be produced from 0.226 g of SOCl<sub>2</sub>?

$\text{SOCl}_{2}\text{(}\ell{}\text{) + H}_{2}\text{O(}\ell{}\text{) }\rightarrow{}\text{ SO}_{2}\text{(g) + 2HCl(g)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa07

**Exercise 7.**

How many moles of O<sub>2</sub> are needed to prepare 1.00 g of Ca(NO<sub>3</sub>)<sub>2</sub>?

$\text{Ca(s) + N}_{2}\text{(g) + 3O}_{2}\text{(g) }\rightarrow{}\text{ Ca(NO}_{3}\text{) }_{2}\text{(s)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa07
:label: sol:ball-ch05-s04-qs01-qd01-qa07
:class: dropdown

0.0183 mol
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa08

**Exercise 8.**

How many moles of C<sub>2</sub>H<sub>5</sub>OH are needed to generate 106.7 g of H<sub>2</sub>O?

$\text{C}_{2}\text{H}_{5}\text{OH(}\ell{}\text{) + 3O}_{2}\text{(g) }\rightarrow{}\text{ 2CO}_{2}\text{(g) + 3H}_{2}\text{O(}\ell{}\text{)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa09

**Exercise 9.**

What mass of O<sub>2</sub> can be generated by the decomposition of 100.0 g of NaClO<sub>3</sub>?

$\text{2NaClO}_{3}\text{ }\rightarrow{}\text{ 2NaCl(s) + 3O}_{2}\text{(g)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa09
:label: sol:ball-ch05-s04-qs01-qd01-qa09
:class: dropdown

45.1 g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa10

**Exercise 10.**

What mass of Li<sub>2</sub>O is needed to react with 1,060 g of CO<sub>2</sub>?

$\text{Li}_{2}\text{O(aq) + CO}_{2}\text{(g) }\rightarrow{}\text{ Li}_{2}\text{CO}_{3}\text{(aq)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa11

**Exercise 11.**

What mass of Fe<sub>2</sub>O<sub>3</sub> must be reacted to generate 324 g of Al<sub>2</sub>O<sub>3</sub>?

$\text{Fe}_{2}\text{O}_{3}\text{(s) + 2Al(s) }\rightarrow{}\text{ 2Fe(s) + Al}_{2}\text{O}_{3}\text{(s)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa11
:label: sol:ball-ch05-s04-qs01-qd01-qa11
:class: dropdown

507 g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa12

**Exercise 12.**

What mass of Fe is generated when 100.0 g of Al are reacted?

$\text{Fe}_{2}\text{O}_{3}\text{(s) + 2Al(s) }\rightarrow{}\text{ 2Fe(s) + Al}_{2}\text{O}_{3}\text{(s)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa13

**Exercise 13.**

What mass of MnO<sub>2</sub> is produced when 445 g of H<sub>2</sub>O are reacted?

$\text{H}_{2}\text{O(}\ell{}\text{) + 2MnO}_{4}^{-}\text{(aq) + Br}^{-}\text{(aq) }\rightarrow{}\text{ BrO}_{3}^{-}\text{(aq) + 2MnO}_{2}\text{(s) + 2OH}^{-}\text{(aq)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa13
:label: sol:ball-ch05-s04-qs01-qd01-qa13
:class: dropdown

4.30 × 10<sup>3</sup> g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa14

**Exercise 14.**

What mass of PbSO<sub>4</sub> is produced when 29.6 g of H<sub>2</sub>SO<sub>4</sub> are reacted?

$\text{Pb(s) + PbO}_{2}\text{(s) + 2H}_{2}\text{SO}_{4}\text{(aq) }\rightarrow{}\text{ 2PbSO}_{4}\text{(s) + 2H}_{2}\text{O(}\ell{}\text{)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa15

**Exercise 15.**

If 83.9 g of ZnO are formed, what mass of Mn<sub>2</sub>O<sub>3</sub> is formed with it?

$\text{Zn(s) + 2MnO}_{2}\text{(s) }\rightarrow{}\text{ ZnO(s) + Mn}_{2}\text{O}_{3}\text{(s)}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa15
:label: sol:ball-ch05-s04-qs01-qd01-qa15
:class: dropdown

163 g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa16

**Exercise 16.**

If 14.7 g of NO<sub>2</sub> are reacted, what mass of H<sub>2</sub>O is reacted with it?

$\text{3NO}_{2}\text{(g) + H}_{2}\text{O(}\ell{}\text{) }\rightarrow{}\text{ 2HNO}_{3}\text{(aq) + NO(g)}$
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa17

**Exercise 17.**

If 88.4 g of CH<sub>2</sub>S are reacted, what mass of HF is produced?

$\text{CH}_{2}\text{S + 6F}_{2}\text{ }\rightarrow{}\text{ CF}_{4}\text{ + 2HF + SF}_{6}$
```

```{solution} ex:ball-ch05-s04-qs01-qd01-qa17
:label: sol:ball-ch05-s04-qs01-qd01-qa17
:class: dropdown

76.7 g
```

```{exercise}
:label: ex:ball-ch05-s04-qs01-qd01-qa18

**Exercise 18.**

If 100.0 g of Cl<sub>2</sub> are needed, what mass of NaOCl must be reacted?

$\text{NaOCl + HCl }\rightarrow{}\text{ NaOH + Cl}_{2}$
```
