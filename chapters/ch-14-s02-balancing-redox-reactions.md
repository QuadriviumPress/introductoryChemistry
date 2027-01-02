---
downloads:
  - file: ../exports/ch-14.pdf
    title: Download chapter PDF
    static: true
title: "14.2 Balancing Redox Reactions"
---

(sec:ch14:s02)=

# 14.2 Balancing Redox Reactions

[Key Takeaways](#review-14-s02-takeaway) · [Exercises](#review-14-s02)

```{note} Learning Objectives

1. Learn to balanced simple redox reactions by inspection.
2. Learn to balance complex redox reactions by the half reaction method.
3. Use the solvent, or parts of it, as a reactant or a product in balancing a redox reaction.
```

Balancing simple redox reactions can be a straightforward matter of going back and forth between products and reactants. For example, in the redox reaction of Na and Cl<sub>2</sub>:

$$
\text{Na + Cl}_{2}\text{ }\rightarrow{}\text{ NaCl}
$$

it should be immediately clear that the Cl atoms are not balanced. We can fix this by putting the coefficient 2 in front of the product:

$$
\text{Na + Cl}_{2}\text{ }\rightarrow{}\text{ 2NaCl}
$$

However, now the sodium is unbalanced. This can be fixed by including the coefficient 2 in front of the Na reactant:

$$
\text{2Na + Cl}_{2}\text{ }\rightarrow{}\text{ 2NaCl}
$$

This reaction is now balanced. That was fairly straightforward; we say that we are able to balance the reaction *by inspection*. Many simple redox reactions can be balanced by inspection.

```{exercise}
:label: ex:ball-ch14-s02-n02

**Example 3**

Balance this redox reaction by inspection.

$\text{SO}_{2}\text{ + O}_{2}\text{ }\rightarrow{}\text{ SO}_{3}$
```

```{solution} ex:ball-ch14-s02-n02
:label: sol:ball-ch14-s02-n02
:class: dropdown

There is one S atom on both sides of the equation, so the sulfur is balanced. However, the reactant side has four O atoms while the product side has three. Clearly we need more O atoms on the product side, so let us start by including the coefficient 2 on the SO<sub>3</sub>:

$\text{SO}_{2}\text{ + O}_{2}\text{ }\rightarrow{}\text{ 2SO}_{3}$

This now gives us six O atoms on the product side, and it also imbalances the S atoms. We can balance both the elements by adding coefficient 2 on the SO<sub>2</sub> on the reactant side:

$\text{2SO}_{2}\text{ + O}_{2}\text{ }\rightarrow{}\text{ 2SO}_{3}$

This gives us two S atoms on both sides and a total of six O atoms on both sides of the chemical equation. This redox reaction is now balanced.
```

```{exercise}
:label: ex:ball-ch14-s02-n02-ty2

**Test Yourself**

Balance this redox reaction by inspection.

$\text{Al + O}_{2}\text{ }\rightarrow{}\text{ Al}_{2}\text{O}_{3}$
```

```{solution} ex:ball-ch14-s02-n02-ty2
:label: sol:ball-ch14-s02-n02-ty2
:class: dropdown

4Al + 3O<sub>2</sub> → 2Al<sub>2</sub>O<sub>3</sub>
```

The first thing you should do when encountering an unbalanced redox reaction is to try to balance it by inspection.

Some redox reactions are not easily balanced by inspection. Consider this redox reaction:

$$
\text{Al + Ag}^{+}\text{ }\rightarrow{}\text{ Al}^{3+}\text{ + Ag}
$$

At first glance, this equation seems balanced: there is one Ag atom on both sides and one Al atom on both sides. However, if you look at the total charge on each side, there is a charge imbalance: the reactant side has a total charge of 1+, while the product side has a total charge of 3+. Something is amiss with this chemical equation; despite the equal number of atoms on each side, it is not balanced.

A fundamental point about redox reactions that has not arisen previously is that *the total number of electrons being lost must equal the total number of electrons being gained* for a redox reaction to be balanced. This is not the case for the aluminum and silver reaction: the Al atom loses three electrons to become the Al<sup>3+</sup> ion, while the Ag<sup>+</sup> ion gains only one electron to become elemental silver.

To balance this, we will write each oxidation and reduction reaction separately, listing the number of electrons explicitly in each. Individually, the oxidation and reduction reactions are called **half reactions** (*The individual oxidation or reduction reaction of a redox reaction.*). We will then take multiples of each reaction until the number of electrons on each side cancels completely and combine the half reactions into an overall reaction, which should then be balanced. This method of balancing redox reactions is called the **half reaction method** (*The method of balancing redox reactions by writing and balancing the individual half reactions.*). (There are other ways of balancing redox reactions, but this is the only one that will be used in this text. The reason for this will be seen in {ref}`Chapter 14 "Oxidation and Reduction" <ch:ch14>`, {ref}`Section 14.3 "Applications of Redox Reactions: Voltaic Cells" <sec:ch14:s03>`.)

The oxidation half reaction involves aluminum, which is being oxidized:

$$
\text{Al }\rightarrow{}\text{ Al}^{3+}
$$

This half reaction is not completely balanced because the overall charges on each side are not equal. When an Al atom is oxidized to Al<sup>3+</sup>, it loses three electrons. We can write these electrons explicitly as products:

$$
\text{Al }\rightarrow{}\text{ Al}^{3+}\text{ + 3e}^{-}
$$

Now this half reaction is balanced—in terms of both atoms and charges.

The reduction half reaction involves silver:

$$
\text{Ag}^{+}\text{ }\rightarrow{}\text{ Ag}
$$

The overall charge is not balanced on both sides. But we can fix this by adding one electron to the reactant side because the Ag<sup>+</sup> ion must accept one electron to become the neutral Ag atom:

$$
\text{Ag}^{+}\text{ + e}^{-}\text{ }\rightarrow{}\text{ Ag}
$$

This half reaction is now also balanced.

When combining the two half reactions into a balanced chemical equation, the key is that *the total number of electrons must cancel*, so the number of electrons lost by atoms are equal to the number of electrons gained by other atoms. This may require we multiply one or both half reaction(s) by an integer to make the number of electrons on each side equal. With three electrons as products and one as reactant, the least common multiple of these two numbers is three: we can use a single aluminum reaction but must take three times the silver reaction:

$$
\text{Al }\rightarrow{}\text{ Al}^{3+}\text{ + 3e}^{-}
$$

$$
\text{3 }\times{}\text{ [Ag}^{+}\text{ + e}^{-}\text{ }\rightarrow{}\text{ Ag]}
$$

The 3 on the second reaction is distributed to all species in the reaction:

$$
\text{Al }\rightarrow{}\text{ Al}^{3+}\text{ + 3e}^{-}
$$

$$
\text{3Ag}^{+}\text{ + 3e}^{-}\text{ }\rightarrow{}\text{ 3Ag}
$$

Now the two half reactions can be combined just like two algebraic equations, with the arrow serving as the equals sign. The same species on opposite sides of the arrow can be canceled:

$$
{\text{Al + 3Ag}}^{\text{+}}\text{+}{\text{ 3e}}^{-}\rightarrow{}{\text{Al}}^{\text{3+}}\text{+ 3Ag +}{\text{ 3e}}^{-}
$$

The net balanced redox reaction is as follows:

$$
\text{Al + 3Ag}^{+}\text{ }\rightarrow{}\text{ Al}^{3+}\text{ + 3Ag}
$$

There is still only one Al atom on each side of the chemical equation, but there are now three Ag atoms, and the total charge on each side of the equation is the same (3+ for both sides). This redox reaction is balanced. It took more effort to use the half reaction method than by inspection, but the correct balanced redox reaction was obtained.

```{exercise}
:label: ex:ball-ch14-s02-n03

**Example 4**

Balance this redox reaction by using the half reaction method.

$\text{Fe}^{2+}\text{ + Cr }\rightarrow{}\text{ Fe + Cr}^{3+}$
```

```{solution} ex:ball-ch14-s02-n03
:label: sol:ball-ch14-s02-n03
:class: dropdown

We start by writing the two half reactions. Chromium is being oxidized, and iron is being reduced:

$\text{Cr }\rightarrow{}\text{ Cr}^{3+}\text{     oxidation}$

$\text{Fe}^{2+}\text{ }\rightarrow{}\text{ Fe     reduction}$

Then we include the appropriate number of electrons on the proper side to balance the charges for each reaction:

$\text{Cr }\rightarrow{}\text{ Cr}^{3+}\text{ + 3e}^{-}$

$\text{Fe}^{2+}\text{ + 2e}^{-}\text{ }\rightarrow{}\text{ Fe}$

The first reaction involves three electrons, while the second reaction involves two electrons. The least common multiple of these two numbers is six, so to get six electrons in each reaction we need to double the first reaction and triple the second one:

$\text{2 }\times{}\text{ [Cr }\rightarrow{}\text{ Cr}^{3+}\text{ + 3e}^{-}\text{] = 2Cr }\rightarrow{}\text{ 2Cr}^{3+}\text{ + 6e}^{-}$

$\text{3 }\times{}\text{ [Fe}^{2+}\text{ + 2e}^{-}\text{ }\rightarrow{}\text{ Fe] = 3Fe}^{2+}\text{ + 6e}^{-}\text{ }\rightarrow{}\text{ 3Fe}$

We can combine the two final reactions, noting that the electrons cancel:

$$
{\text{2Cr + 3Fe}}^{\text{2+}}\text{+}{\text{ 6e}}^{-}\rightarrow{}{\text{2Cr}}^{\text{3+}}\text{+ 3Fe +}{\text{ 6e}}^{-}
$$

The overall, balanced redox reaction is

$\text{2Cr + 3Fe}^{2+}\text{ }\rightarrow{}\text{ 2Cr}^{3+}\text{ + 3Fe}$
```

```{exercise}
:label: ex:ball-ch14-s02-n03-ty2

**Test Yourself**

Balance this redox reaction by using the half reaction method.

$\text{O}^{2-}\text{ + F}_{2}\text{ }\rightarrow{}\text{ O}_{2}\text{ + F}^{-}$
```

```{solution} ex:ball-ch14-s02-n03-ty2
:label: sol:ball-ch14-s02-n03-ty2
:class: dropdown

2O<sup>2−</sup> + 2F<sub>2</sub> → O<sub>2</sub> + 4F<sup>−</sup>
```

Many redox reactions occur in aqueous solution—in water. Because of this, in many cases H<sub>2</sub>O or a fragment of an H<sub>2</sub>O molecule (H<sup>+</sup> or OH<sup>−</sup>, in particular) can participate in the redox reaction. As such, we need to learn how to incorporate the solvent into a balanced redox equation.

Consider the following oxidation half reaction in aqueous solution, which has one Cr atom on each side:

$$
\text{Cr}^{3+}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}
$$

Here, the Cr atom is going from the +3 to the +7 oxidation state. To do this, the Cr atom must lose four electrons. Let us start by listing the four electrons as products:

$$
\text{Cr}^{3+}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 4e}^{-}
$$

But where do the O atoms come from? They come from water molecules or a common fragment of a water molecule that contains an O atom: the OH<sup>−</sup> ion. When we balance this half reaction, we should feel free to include either of these species in the reaction to balance the elements. Let us use H<sub>2</sub>O to balance the O atoms; we need to include four water molecules to balance the four O atoms in the products:

$$
\text{4H}_{2}\text{O + Cr}^{3+}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 4e}^{-}
$$

This balances the O atoms, but now introduces hydrogen to the reaction. We can balance the H atoms by adding an H<sup>+</sup> ion, which is another fragment of the water molecule. We need to add eight H<sup>+</sup> ions to the product side:

$$
\text{4H}_{2}\text{O + Cr}^{3+}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 4e}^{-}\text{ + 8H}^{+}
$$

The Cr atoms are balanced, the O atoms are balanced, and the H atoms are balanced; if we check the total charge on both sides of the chemical equation, they are the same (3+, in this case). This half reaction is now balanced, using water molecules and parts of water molecules as reactants and products.

Reduction reactions can be balanced in a similar fashion. When oxidation and reduction half reactions are individually balanced, they can be combined in the same fashion as before: by taking multiples of each half reaction as necessary to cancel all electrons. Other species, such as H<sup>+</sup>, OH<sup>−</sup>, and H<sub>2</sub>O, may also have to be canceled in the final balanced reaction.

Unless otherwise noted, it does not matter if you add H<sub>2</sub>O or OH<sup>−</sup> as a source of O atoms, although a reaction may specify *acidic solution* or *basic solution* as a hint of what species to use or what species to avoid. OH<sup>−</sup> ions are not very common in acidic solutions, so they should be avoided in those circumstances.

```{exercise}
:label: ex:ball-ch14-s02-n04

**Example 5**

Balance this redox reaction. Assume a basic solution.

$\text{MnO}_{2}\text{ + CrO}_{3}^{-}\text{ }\rightarrow{}\text{ Mn + CrO}_{4}^{-}$
```

```{solution} ex:ball-ch14-s02-n04
:label: sol:ball-ch14-s02-n04
:class: dropdown

We start by separating the oxidation and reduction processes so we can balance each half reaction separately. The oxidation reaction is as follows:

$\text{CrO}_{3}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}$

The Cr atom is going from a +5 to a +7 oxidation state and loses two electrons in the process. We add those two electrons to the product side:

$\text{CrO}_{3}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 2e}^{-}$

Now we must balance the O atoms. Because the solution is basic, we should use OH<sup>−</sup> rather than H<sub>2</sub>O:

$\text{OH}^{-}\text{ + CrO}_{3}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 2e}^{-}$

We have introduced H atoms as part of the reactants; we can balance them by adding H<sup>+</sup> as products:

$\text{OH}^{-}\text{ + CrO}_{3}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 2e}^{-}\text{ + H}^{+}$

If we check the atoms and the overall charge on both sides, we see that this reaction is balanced. However, if the reaction is occurring in a basic solution, it is unlikely that H<sup>+</sup> ions will be present in quantity. The way to address this is to add an additional OH<sup>−</sup> ion to each side of the equation:

$\text{OH}^{-}\text{ + CrO}_{3}^{-}\text{ + OH}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 2e}^{-}\text{ + H}^{+}\text{ + OH}^{-}$

The two OH<sup>−</sup> ions on the left side can be grouped together as 2OH<sup>−</sup>. On the right side, the H<sup>+</sup> and OH<sup>−</sup> ions can be grouped into an H<sub>2</sub>O molecule:

$\text{2OH}^{-}\text{ + CrO}_{3}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 2e}^{-}\text{ + H}_{2}\text{O}$

This is a more appropriate form for a basic solution.

Now we balance the reduction reaction:

$\text{MnO}_{2}\text{ }\rightarrow{}\text{ Mn}$

The Mn atom is going from +4 to 0 in oxidation number, which requires a gain of four electrons:

$\text{4e}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ Mn}$

Then we balance the O atoms and then the H atoms:

$\text{4e}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ Mn + 2OH}^{-}$

$\text{2H}^{+}\text{ + 4e}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ Mn + 2OH}^{-}$

We add two OH<sup>−</sup> ions to each side to eliminate the H<sup>+</sup> ion in the reactants; the reactant species combine to make two water molecules, and the number of OH<sup>−</sup> ions in the product increases to four:

$\text{2H}_{2}\text{O + 4e}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ Mn + 4OH}^{-}$

This reaction is balanced for a basic solution.

Now we combine the two balanced half reactions. The oxidation reaction has two electrons, while the reduction reaction has four. The least common multiple of these two numbers is four, so we multiply the oxidation reaction by 2 so that the electrons are balanced:

$\text{2 }\times{}\text{ [2OH}^{-}\text{ + CrO}_{3}^{-}\text{ }\rightarrow{}\text{ CrO}_{4}^{-}\text{ + 2e}^{-}\text{ + H}_{2}\text{O]}$

$\text{2H}_{2}\text{O + 4e}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ Mn + 4OH}^{-}$

Combining these two equations results in the following equation:

$\text{4OH}^{-}\text{ + 2CrO}_{3}^{-}\text{ + 2H}_{2}\text{O + 4e}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ 2CrO}_{4}^{-}\text{ + 4e}^{-}\text{ + 2H}_{2}\text{O + Mn + 4OH}^{-}$

The four electrons cancel. So do the two H<sub>2</sub>O molecules and the four OH<sup>−</sup> ions. What remains is

$\text{2CrO}_{3}^{-}\text{ + MnO}_{2}\text{ }\rightarrow{}\text{ 2CrO}_{4}^{-}\text{ + Mn}$

which is our final balanced redox reaction.
```

```{exercise}
:label: ex:ball-ch14-s02-n04-ty2

**Test Yourself**

Balance this redox reaction. Assume a basic solution.

$\text{Cl}^{-}\text{ + MnO}_{4}^{-}\text{ }\rightarrow{}\text{ MnO}_{2}\text{ + ClO}_{3}^{-}$
```

```{solution} ex:ball-ch14-s02-n04-ty2
:label: sol:ball-ch14-s02-n04-ty2
:class: dropdown

H<sub>2</sub>O + Cl<sup>−</sup> + 2MnO<sub>4</sub><sup>−</sup> → 2MnO<sub>2</sub> + ClO<sub>3</sub><sup>−</sup> + 2OH<sup>−</sup>
```

(review-14-s02-takeaway)=
## Review

```{important} Key Takeaways

- Redox reactions can be balanced by inspection or by the half reaction method.
- A solvent may participate in redox reactions; in aqueous solutions, H<sub>2</sub>O, H<sup>+</sup>, and OH<sup>−</sup> may be reactants or products.
```

(review-14-s02)=
## Exercises

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa01

**Exercise 1.**

Balance these redox reactions by inspection.

a. Na + F<sub>2</sub> → NaF
b. Al<sub>2</sub>O<sub>3</sub> + H<sub>2</sub> → Al + H<sub>2</sub>O
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa01
:label: sol:ball-ch14-s02-qs01-qd01-qa01
:class: dropdown

a. 2Na + F<sub>2</sub> → 2NaF
b. Al<sub>2</sub>O<sub>3</sub> + 3H<sub>2</sub> → 2Al + 3H<sub>2</sub>O
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa02

**Exercise 2.**

Balance these redox reactions by inspection.

a. Fe<sub>2</sub>S<sub>3</sub> + O<sub>2</sub> → Fe<sub>2</sub>O<sub>3</sub> + S
b. Cu<sub>2</sub>O + H<sub>2</sub> → Cu + H<sub>2</sub>O
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa03

**Exercise 3.**

Balance these redox reactions by inspection.

a. CH<sub>4</sub> + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O
b. P<sub>2</sub>O<sub>5</sub> + Cl<sub>2</sub> → PCl<sub>3</sub> + O<sub>2</sub>
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa03
:label: sol:ball-ch14-s02-qs01-qd01-qa03
:class: dropdown

a. CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O
b. 2P<sub>2</sub>O<sub>5</sub> + 6Cl<sub>2</sub> → 4PCl<sub>3</sub> + 5O<sub>2</sub>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa04

**Exercise 4.**

Balance these redox reactions by inspection.

a. PbCl<sub>2</sub> + FeCl<sub>3</sub> → PbCl<sub>4</sub> + FeCl<sub>2</sub>
b. SO<sub>2</sub> + F<sub>2</sub> → SF<sub>4</sub> + OF<sub>2</sub>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa05

**Exercise 5.**

Balance these redox reactions by the half reaction method.

a. Ca + H<sup>+</sup> → Ca<sup>2+</sup> + H<sub>2</sub>
b. Sn<sup>2+</sup> → Sn + Sn<sup>4+</sup> (Hint: both half reactions will start with the same reactant.)
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa05
:label: sol:ball-ch14-s02-qs01-qd01-qa05
:class: dropdown

a. Ca + 2H<sup>+</sup> → Ca<sup>2+</sup> + H<sub>2</sub>
b. 2Sn<sup>2+</sup> → Sn + Sn<sup>4+</sup>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa06

**Exercise 6.**

Balance these redox reactions by the half reaction method.

a. Fe<sup>3+</sup> + Sn<sup>2+</sup> → Fe + Sn<sup>4+</sup>
b. Pb<sup>2+</sup> → Pb + Pb<sup>4+</sup> (Hint: both half reactions will start with the same reactant.)
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa07

**Exercise 7.**

Balance these redox reactions by the half reaction method.

a. Na + Hg<sub>2</sub>Cl<sub>2</sub> → NaCl + Hg
b. Al<sub>2</sub>O<sub>3</sub> + C → Al + CO<sub>2</sub>
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa07
:label: sol:ball-ch14-s02-qs01-qd01-qa07
:class: dropdown

a. 2Na + Hg<sub>2</sub>Cl<sub>2</sub> → 2NaCl + 2Hg
b. 2Al<sub>2</sub>O<sub>3</sub> + 3C → 4Al + 3CO<sub>2</sub>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa08

**Exercise 8.**

Balance these redox reactions by the half reaction method.

a. Br<sup>−</sup> + I<sub>2</sub> → I<sup>−</sup> + Br<sub>2</sub>
b. CrCl<sub>3</sub> + F<sub>2</sub> → CrF<sub>3</sub> + Cl<sub>2</sub>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa09

**Exercise 9.**

Balance these redox reactions that occur in aqueous solution. Use whatever water-derived species is necessary; there may be more than one correct balanced equation.

a. Cu + NO<sub>3</sub><sup>−</sup> → Cu<sup>2+</sup> + NO<sub>2</sub>
b. Fe + MnO<sub>4</sub><sup>−</sup> → Fe<sup>3+</sup> + Mn
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa09
:label: sol:ball-ch14-s02-qs01-qd01-qa09
:class: dropdown

a. 4H<sup>+</sup> + Cu + 2NO<sub>3</sub><sup>−</sup> → Cu<sup>2+</sup> + 2NO<sub>2</sub> + 2H<sub>2</sub>O in acidic solution; 2H<sub>2</sub>O + Cu + 2NO<sub>3</sub><sup>−</sup> → Cu<sup>2+</sup> + 2NO<sub>2</sub> + 4OH<sup>−</sup> in basic solution
b. 24H<sup>+</sup> + 3MnO<sub>4</sub><sup>−</sup> + 7Fe → 7Fe<sup>3+</sup> + 3Mn + 12H<sub>2</sub>O in acidic solution; 12H<sub>2</sub>O + 3MnO<sub>4</sub><sup>−</sup> + 7Fe → 7Fe<sup>3+</sup> + 3Mn + 24OH<sup>−</sup> in basic solution
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa10

**Exercise 10.**

Balance these redox reactions that occur in aqueous solution. Use whatever water-derived species is necessary; there may be more than one correct balanced equation.

a. CrO<sub>3</sub> + Ni<sup>2+</sup> → Cr<sup>3+</sup> + Ni<sup>3+</sup>
b. OsO<sub>4</sub> + C<sub>2</sub>H<sub>4</sub> → Os + CO<sub>2</sub>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa11

**Exercise 11.**

Balance these redox reactions that occur in aqueous solution. Use whatever water-derived species is necessary; there may be more than one correct balanced equation.

a. ClO<sup>−</sup> + Ti<sup>2+</sup> → Ti<sup>4+</sup> + Cl<sup>−</sup>
b. BrO<sub>3</sub><sup>−</sup> + Ag → Ag<sup>+</sup> + BrO<sub>2</sub>
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa11
:label: sol:ball-ch14-s02-qs01-qd01-qa11
:class: dropdown

a. 2H<sup>+</sup> + ClO<sup>−</sup> + Ti<sup>2+</sup> → Cl<sup>−</sup> + H<sub>2</sub>O + Ti<sup>4+</sup> in acidic solution; H<sub>2</sub>O + ClO<sup>−</sup> + Ti<sup>2+</sup> → Cl<sup>−</sup> + Ti<sup>4+</sup> + 2OH<sup>−</sup> in basic solution
b. 2H<sup>+</sup> + BrO<sub>3</sub><sup>−</sup> + Ag → BrO<sub>2</sub> + H<sub>2</sub>O + Ag<sup>+</sup> in acidic solution; H<sub>2</sub>O + BrO<sub>3</sub><sup>−</sup> + Ag → BrO<sub>2</sub> + Ag<sup>+</sup> + 2OH<sup>−</sup> in basic solution
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa12

**Exercise 12.**

Balance these redox reactions that occur in aqueous solution. Use whatever water-derived species is necessary; there may be more than one correct balanced equation.

a. H<sub>2</sub>O<sub>2</sub> + NO → N<sub>2</sub>O<sub>3</sub> + H<sub>2</sub>O
b. VO<sub>2</sub><sup>+</sup> + NO → V<sup>3+</sup> + NO<sub>2</sub>
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa13

**Exercise 13.**

Explain why this chemical equation is not balanced and balance it if it can be balanced.

$\text{Cr}^{2+}\text{ + Cl}_{2}\text{ }\rightarrow{}\text{ Cr}^{3+}\text{ + 2Cl}^{-}$
```

```{solution} ex:ball-ch14-s02-qs01-qd01-qa13
:label: sol:ball-ch14-s02-qs01-qd01-qa13
:class: dropdown

The charges are not properly balanced. The correct balanced equation is 2Cr<sup>2+</sup> + Cl<sub>2</sub> → 2Cr<sup>3+</sup> + 2Cl<sup>−</sup>.
```

```{exercise}
:label: ex:ball-ch14-s02-qs01-qd01-qa14

**Exercise 14.**

Explain why this equation is not balanced and balance it if it can be balanced.

$\text{O}_{2}\text{ + 2H}_{2}\text{O + Br}_{2}\text{ }\rightarrow{}\text{ 4OH}^{-}\text{ + 2Br}^{-}$
```
