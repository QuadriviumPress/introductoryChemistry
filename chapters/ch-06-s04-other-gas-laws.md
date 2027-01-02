---
downloads:
  - file: ../exports/ch-06.pdf
    title: Download chapter PDF
    static: true
title: "6.4 Other Gas Laws"
---

(sec:ch06:s04)=

# 6.4 Other Gas Laws

[Key Takeaways](#review-06-s04-takeaway) · [Exercises](#review-06-s04)

```{note} Learning Objectives

1. Review other simple gas laws.
2. Learn and apply the combined gas law.
```

You may notice in Boyle’s law and Charles’s law that we actually refer to four physical properties of a gas: pressure (*P*), volume (*V*), temperature (*T*), and amount (in moles; *n*). We do this because these are the only four independent physical properties of a gas. There are other physical properties, but they are all related to one (or more) of these four properties.

Boyle’s law is written in terms of two of these properties, with the other two being held constant. Charles’s law is written in terms of two different properties, with the other two being held constant. It may not be surprising to learn that there are other gas laws that relate other pairs of properties—as long as the other two are held constant. Here we will mention a few.

*Gay-Lussac’s law* relates pressure with absolute temperature. In terms of two sets of data, Gay-Lussac’s law is

$$
\begin{aligned}
\frac{{P}_{1}}{{T}_{1}}=\frac{{P}_{2}}{{T}_{2}} & \text{at constant }V\text{ and }n
\end{aligned}
$$

Note that it has a structure very similar to that of Charles’s law, only with different variables—pressure instead of volume. *Avogadro’s law* introduces the last variable for amount. The original statement of Avogadro’s law states that equal volumes of different gases at the same temperature and pressure contain the same number of particles of gas. Because the number of particles is related to the number of moles (1 mol = 6.022 × 10<sup>23</sup> particles), Avogadro’s law essentially states that equal volumes of different gases at the same temperature and pressure contain the same *amount* (moles, particles) of gas. Put mathematically into a gas law, Avogadro’s law is

$$
\begin{aligned}
\frac{{V}_{1}}{{n}_{1}}=\frac{{V}_{2}}{{n}_{2}} & \text{at constant }P\text{ and }T
\end{aligned}
$$

(First announced in 1811, it was Avogadro’s proposal that volume is related to the number of particles that eventually led to naming the number of things in a mole as Avogadro’s number.) Avogadro’s law is useful because for the first time we are seeing amount, in terms of the number of moles, as a variable in a gas law.

```{exercise}
:label: ex:ball-ch06-s04-n02

**Example 7**

A 2.45 L volume of gas contains 4.5 × 10<sup>21</sup> gas particles. How many gas particles are there in 3.87 L if the gas is at constant pressure and temperature?
```

```{solution} ex:ball-ch06-s04-n02
:label: sol:ball-ch06-s04-n02
:class: dropdown

We can set up Avogadro’s law as follows:

$$
\frac{\text{2}\text{.45 L}}{4.5\,\times{}\,{10}^{21}\text{ particles}}=\frac{\text{3}\text{.87 L}}{{n}_{2}}
$$

We algebraically rearrange to solve for *n*<sub>2</sub>:

$$
{n}_{2}=\frac{(\text{3}\text{.87}\text{ L}\text{)(4}\text{.5}\,\times{}\,{\text{10}}^{21}\text{ particles)}}{2.45\text{ L}}
$$

The L units cancel, so we solve for *n*<sub>2</sub>:

$n_{2}\text{ = 7.1 }\times{}\text{ 10}^{21}\text{ particles}$
```

```{exercise}
:label: ex:ball-ch06-s04-n02-ty2

**Test Yourself**

A 12.8 L volume of gas contains 3.00 × 10<sup>20</sup> gas particles. At constant temperature and pressure, what volume do 8.22 × 10<sup>18</sup> gas particles fill?
```

```{solution} ex:ball-ch06-s04-n02-ty2
:label: sol:ball-ch06-s04-n02-ty2
:class: dropdown

0.351 L
```

The variable *n* in Avogadro’s law can also stand for the number of moles of gas in addition to the number of particles.

One thing we notice about all the gas laws is that, collectively, volume and pressure are always in the numerator, and temperature is always in the denominator. This suggests that we can propose a gas law that combines pressure, volume, and temperature. This gas law is known as the **combined gas law** (*A gas law that combines pressure, volume, and temperature.*), and its mathematical form is

$$
\begin{aligned}
\frac{{P}_{1}{V}_{1}}{{T}_{1}}=\frac{{P}_{2}{V}_{2}}{{T}_{2}} & \text{at constant }n
\end{aligned}
$$

This allows us to follow changes in all three major properties of a gas. Again, the usual warnings apply about how to solve for an unknown algebraically (isolate it on one side of the equation in the numerator), units (they must be the same for the two similar variables of each type), and units of temperature (which must be kelvins).

```{exercise}
:label: ex:ball-ch06-s04-n03

**Example 8**

A sample of gas at an initial volume of 8.33 L, an initial pressure of 1.82 atm, and an initial temperature of 286 K simultaneously changes its temperature to 355 K and its volume to 5.72 L. What is the final pressure of the gas?
```

```{solution} ex:ball-ch06-s04-n03
:label: sol:ball-ch06-s04-n03
:class: dropdown

We can use the combined gas law directly; all the units are consistent with each other, and the temperatures are given in Kelvin. Substituting,

$$
\frac{\text{(1}\text{.82 atm)(8}\text{.33 L)}}{\text{286 K}}=\frac{{P}_{2}\text{(5}\text{.72 L)}}{\text{355 K}}
$$

We rearrange this to isolate the *P*<sub>2</sub> variable all by itself. When we do so, certain units cancel:

$$
\frac{\text{(1}\text{.82 atm)(8}\text{.33}\text{ L)}\text{(355}\text{ K)}}{\text{(286}\text{ K)}\text{(5}\text{.72}\text{ L)}}={P}_{2}
$$

Multiplying and dividing all the numbers, we get

$P_{2}\text{ = 3.29 atm}$

Ultimately, the pressure increased, which would have been difficult to predict because two properties of the gas were changing.
```

```{exercise}
:label: ex:ball-ch06-s04-n03-ty2

**Test Yourself**

If *P*<sub>1</sub> = 662 torr, *V*<sub>1</sub> = 46.7 mL, *T*<sub>1</sub> = 266 K, *P*<sub>2</sub> = 409 torr, and *T*<sub>2</sub> = 371 K, what is *V*<sub>2</sub>?
```

```{solution} ex:ball-ch06-s04-n03-ty2
:label: sol:ball-ch06-s04-n03-ty2
:class: dropdown

105 mL
```

As with other gas laws, if you need to determine the value of a variable in the denominator of the combined gas law, you can either cross-multiply all the terms or just take the reciprocal of the combined gas law. Remember, the variable you are solving for must be in the numerator and all by itself on one side of the equation.

(review-06-s04-takeaway)=
## Review

```{important} Key Takeaways

- There are other gas laws that relate any two physical properties of a gas.
- The combined gas law relates pressure, volume, and temperature of a gas.
```

(review-06-s04)=
## Exercises

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa01

**Exercise 1.**

State Gay-Lussac’s law.
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa01
:label: sol:ball-ch06-s04-qs01-qd01-qa01
:class: dropdown

The pressure of a gas is proportional to its absolute temperature.
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa02

**Exercise 2.**

State Avogadro’s law.
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa03

**Exercise 3.**

Use Gay-Lussac’s law to determine the final pressure of a gas whose initial pressure is 602 torr, initial temperature is 356 K, and final temperature is 277 K. Assume volume and amount are held constant.
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa03
:label: sol:ball-ch06-s04-qs01-qd01-qa03
:class: dropdown

468 torr
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa04

**Exercise 4.**

Use Gay-Lussac’s law to determine the final temperature of a gas whose initial pressure is 1.88 atm, initial temperature is 76.3 K, and final pressure is 6.29 atm. Assume volume and amount are held constant.
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa05

**Exercise 5.**

If 3.45 × 10<sup>22</sup> atoms of Ar have a volume of 1.55 L at a certain temperature and pressure, what volume do 6.00 × 10<sup>23</sup> atoms of Ar have at the same temperature and pressure?
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa05
:label: sol:ball-ch06-s04-qs01-qd01-qa05
:class: dropdown

27.0 L
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa06

**Exercise 6.**

If 5.55 × 10<sup>22</sup> atoms of He occupy a volume of 2.06 L at 0°C at 1.00 atm pressure, what volume do 2.08 × 10<sup>23</sup> atoms of He occupy under the same conditions?
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa07

**Exercise 7.**

Use Avogadro’s law to determine the final volume of a gas whose initial volume is 6.72 L, initial amount is 3.88 mol, and final amount is 6.10 mol. Assume pressure and temperature are held constant.
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa07
:label: sol:ball-ch06-s04-qs01-qd01-qa07
:class: dropdown

10.6 L
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa08

**Exercise 8.**

Use Avogadro’s law to determine the final amount of a gas whose initial volume is 885 mL, initial amount is 0.552 mol, and final volume is 1,477 mL. Assume pressure and temperature are held constant.
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa09

**Exercise 9.**

Use the combined gas law to complete this table. Assume that the amount remains constant in all cases.

| *V*<sub>1</sub> = | *P*<sub>1</sub> = | *T*<sub>1</sub> = | *V*<sub>2</sub> = | *P*<sub>2</sub> = | *T*<sub>2</sub> = |
| --- | --- | --- | --- | --- | --- |
| 56.9 mL | 334 torr | 266 K |   | 722 torr | 334 K |
| 0.976 L | 2.33 atm | 443 K | 1.223 L |   | 355 K |
| 3.66 L | 889 torr | 23°C | 2.19 L | 739 torr |   |
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa09
:label: sol:ball-ch06-s04-qs01-qd01-qa09
:class: dropdown

| *V*<sub>1</sub> = | *P*<sub>1</sub> = | *T*<sub>1</sub> = | *V*<sub>2</sub> = | *P*<sub>2</sub> = | *T*<sub>2</sub> = |
| --- | --- | --- | --- | --- | --- |
| 56.9 mL | 334 torr | 266 K | 33.1 mL | 722 torr | 334 K |
| 0.976 L | 2.33 atm | 443 K | 1.223 L | 1.49 atm | 355 K |
| 3.66 L | 889 torr | 23°C | 2.19 L | 739 torr | 147 K, or −126°C |
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa10

**Exercise 10.**

Use the combined gas law to complete this table. Assume that the amount remains constant in all cases.

| *V*<sub>1</sub> = | *P*<sub>1</sub> = | *T*<sub>1</sub> = | *V*<sub>2</sub> = | *P*<sub>2</sub> = | *T*<sub>2</sub> = |
| --- | --- | --- | --- | --- | --- |
| 56.7 mL | 1.07 atm | −34°C |   | 998 torr | 375 K |
| 3.49 L | 338 torr | 45°C | 1,236 mL |   | 392 K |
| 2.09 mL | 776 torr | 45°C | 0.461 mL | 0.668 atm |   |
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa11

**Exercise 11.**

A gas starts at the conditions 78.9 mL, 3.008 atm, and 56°C. Its conditions change to 35.6 mL and 2.55 atm. What is its final temperature?
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa11
:label: sol:ball-ch06-s04-qs01-qd01-qa11
:class: dropdown

126 K, or −147°C
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa12

**Exercise 12.**

The initial conditions of a sample of gas are 319 K, 3.087 L, and 591 torr. What is its final pressure if volume is changed to 2.222 L and temperature is changed to 299 K?
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa13

**Exercise 13.**

A gas starts with initial pressure of 7.11 atm, initial temperature of 66°C, and initial volume of 90.7 mL. If its conditions change to 33°C and 14.33 atm, what is its final volume?
```

```{solution} ex:ball-ch06-s04-qs01-qd01-qa13
:label: sol:ball-ch06-s04-qs01-qd01-qa13
:class: dropdown

40.6 mL
```

```{exercise}
:label: ex:ball-ch06-s04-qs01-qd01-qa14

**Exercise 14.**

A sample of gas doubles its pressure and doubles its absolute temperature. By what amount does the volume change?
```
