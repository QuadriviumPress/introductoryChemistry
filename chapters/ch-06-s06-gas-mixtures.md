---
downloads:
  - file: ../exports/ch-06.pdf
    title: Download chapter PDF
    static: true
title: "6.6 Gas Mixtures"
---

(sec:ch06:s06)=

# 6.6 Gas Mixtures

[Key Takeaways](#review-06-s06-takeaway) · [Exercises](#review-06-s06)

```{note} Learning Objective

1. Learn Dalton’s law of partial pressures.
```

One of the properties of gases is that they mix with each other. When they do so, they become a solution—a homogeneous mixture. Some of the properties of gas mixtures are easy to determine if we know the composition of the gases in the mix.

In gas mixtures, each component in the gas phase can be treated separately. Each component of the mixture shares the same temperature and volume. (Remember that gases expand to fill the volume of their container; gases in a mixture continue to do that as well.) However, each gas has its own pressure. The **partial pressure** (*The pressure that an individual gas in a mixture has.*) of a gas, *P*<sub>i</sub>, is the pressure that an individual gas in a mixture has. Partial pressures are expressed in torr, millimeters of mercury, or atmospheres like any other gas pressure; however, we use the term *pressure* when talking about pure gases and the term *partial pressure* when we are talking about the individual gas components in a mixture.

**Dalton’s law of partial pressures** (*The total pressure of a gas mixture, ${P}_{\text{tot}}$, is equal to the sum of the partial pressures of the components, ${P}_{\text{i}}$.*) states that the total pressure of a gas mixture, *P*<sub>tot</sub>, is equal to the sum of the partial pressures of the components, *P*<sub>i</sub>:

$$
{P}_{\text{tot}}={P}_{1}+{P}_{2}+{P}_{3}+\text{…}=\underset{\#\text{ of gases}}{\sum{}}{P}_{\text{i}}
$$

Although this may seem to be a trivial law, it reinforces the idea that gases behave independently of each other.

```{exercise}
:label: ex:ball-ch06-s06-n02

**Example 15**

A mixture of H<sub>2</sub> at 2.33 atm and N<sub>2</sub> at 0.77 atm is in a container. What is the total pressure in the container?
```

```{solution} ex:ball-ch06-s06-n02
:label: sol:ball-ch06-s06-n02
:class: dropdown

Dalton’s law of partial pressures states that the total pressure is equal to the sum of the partial pressures. We simply add the two pressures together:

$P_{\text{tot}}\text{ = 2.33 atm + 0.77 atm = 3.10 atm}$
```

```{exercise}
:label: ex:ball-ch06-s06-n02-ty2

**Test Yourself**

Air can be thought of as a mixture of N<sub>2</sub> and O<sub>2</sub>. In 760 torr of air, the partial pressure of N<sub>2</sub> is 608 torr. What is the partial pressure of O<sub>2</sub>?
```

```{solution} ex:ball-ch06-s06-n02-ty2
:label: sol:ball-ch06-s06-n02-ty2
:class: dropdown

152 torr
```

```{exercise}
:label: ex:ball-ch06-s06-n03

**Example 16**

A 2.00 L container with 2.50 atm of H<sub>2</sub> is connected to a 5.00 L container with 1.90 atm of O<sub>2</sub> inside. The containers are opened, and the gases mix. What is the final pressure inside the containers?
```

```{solution} ex:ball-ch06-s06-n03
:label: sol:ball-ch06-s06-n03
:class: dropdown

Because gases act independently of each other, we can determine the resulting final pressures using Boyle’s law and then add the two resulting pressures together to get the final pressure. The total final volume is 2.00 L + 5.00 L = 7.00 L. First, we use Boyle’s law to determine the final pressure of H<sub>2</sub>:

$\text{(2.50 atm)(2.00 L) = }P_{2}\text{(7.00 L)}$

Solving for *P*<sub>2</sub>, we get

$P_{2}\text{ = 0.714 atm = partial pressure of H}_{2}$

Now we do that same thing for the O<sub>2</sub>:

$\text{(1.90 atm)(5.00 L) = }P_{2}\text{(7.00 L)}$

$P_{2}\text{ = 1.36 atm = partial pressure of O}_{2}$

The total pressure is the sum of the two resulting partial pressures:

$P_{\text{tot}}\text{ = 0.714 atm + 1.36 atm = 2.07 atm}$
```

```{exercise}
:label: ex:ball-ch06-s06-n03-ty2

**Test Yourself**

If 0.75 atm of He in a 2.00 L container is connected to a 3.00 L container with 0.35 atm of Ne and the containers are opened, what is the resulting total pressure?
```

```{solution} ex:ball-ch06-s06-n03-ty2
:label: sol:ball-ch06-s06-n03-ty2
:class: dropdown

0.51 atm
```

One of the reasons we have to deal with Dalton’s law of partial pressures is because gases are frequently collected by bubbling through water. As we will see in {ref}`Chapter 10 "Solids and Liquids" <ch:ch10>`, liquids are constantly evaporating into a vapor until the vapor achieves a partial pressure characteristic of the substance and the temperature. This partial pressure is called a **vapor pressure** (*The partial pressure exerted by evaporation of a liquid.*). {ref}`Table 6.2 "Vapor Pressure of Water versus Temperature" <tbl:ch06:s06:t01>` lists the vapor pressures of H<sub>2</sub>O versus temperature. Note that if a substance is normally a gas under a given set of conditions, the term *partial pressure* is used; the term *vapor pressure* is reserved for the partial pressure of a vapor when the liquid is the normal phase under a given set of conditions.

```{table} Vapor Pressure of Water versus Temperature
:label: tbl:ch06:s06:t01

| Temperature (°C) | Vapor Pressure (torr) |   | Temperature (°C) | Vapor Pressure (torr) |
| --- | --- | --- | --- | --- |
| 5 | 6.54 |   | 30 | 31.84 |
| 10 | 9.21 |   | 35 | 42.20 |
| 15 | 12.79 |   | 40 | 55.36 |
| 20 | 17.54 |   | 50 | 92.59 |
| 21 | 18.66 |   | 60 | 149.5 |
| 22 | 19.84 |   | 70 | 233.8 |
| 23 | 21.08 |   | 80 | 355.3 |
| 24 | 22.39 |   | 90 | 525.9 |
| 25 | 23.77 |   | 100 | 760.0 |
```

Any time a gas is collected over water, the total pressure is equal to the partial pressure of the gas *plus* the vapor pressure of water. This means that the amount of gas collected will be less than the total pressure suggests.

```{exercise}
:label: ex:ball-ch06-s06-n04

**Example 17**

Hydrogen gas is generated by the reaction of nitric acid and elemental iron. The gas is collected in an inverted 2.00 L container immersed in a pool of water at 22°C. At the end of the collection, the total pressure inside the container is 733 torr. How many moles of H<sub>2</sub> gas were generated?
```

```{solution} ex:ball-ch06-s06-n04
:label: sol:ball-ch06-s06-n04
:class: dropdown

We need to take into account that the total pressure includes the vapor pressure of water. According to {ref}`Table 6.2 "Vapor Pressure of Water versus Temperature" <tbl:ch06:s06:t01>`, the vapor pressure of water at 22°C is 19.84 torr. According to Dalton’s law of partial pressures, the total pressure equals the sum of the pressures of the individual gases, so

$$
\text{733 torr}={P}_{{\text{H}}_{2}}+{P}_{{\text{H}}_{\text{2}}\text{O}}={P}_{{\text{H}}_{\text{2}}}+\text{ 19}.\text{84 torr}
$$

We solve by subtracting:

$$
{P}_{{\text{H}}_{\text{2}}}=\text{713 torr}
$$

Now we can use the ideal gas law to determine the number of moles (remembering to convert temperature to kelvins, making it 295 K):

$$
\text{(713 torr)(2}\text{.00 L)}=n(62.36\,\frac{\text{L}\cdot{}\text{atm}}{\text{mol}\cdot{}\text{K}})(\text{295 K)}
$$

All the units cancel except for mol, which is what we are looking for. So

$n\text{ = 0.0775 mol H}_{2}\text{ collected}$
```

```{exercise}
:label: ex:ball-ch06-s06-n04-ty2

**Test Yourself**

CO<sub>2</sub>, generated by the decomposition of CaCO<sub>3</sub>, is collected in a 3.50 L container over water. If the temperature is 50°C and the total pressure inside the container is 833 torr, how many moles of CO<sub>2</sub> were generated?
```

```{solution} ex:ball-ch06-s06-n04-ty2
:label: sol:ball-ch06-s06-n04-ty2
:class: dropdown

0.129 mol
```

Finally, we introduce a new unit that can be useful, especially for gases. The **mole fraction** (*The ratio of the number of moles of a component in a mixture divided by the total number of moles in the sample.*), χ<sub>i</sub>, is the ratio of the number of moles of component *i* in a mixture divided by the total number of moles in the sample:

$$
{\chi{}}_{\text{i}}=\frac{\text{moles of component }i}{\text{total number of moles}}
$$

(χ is the lowercase Greek letter *chi*.) Note that mole fraction is *not* a percentage; its values range from 0 to 1. For example, consider the combination of 4.00 g of He and 5.0 g of Ne. Converting both to moles, we get

$$
\text{4}\text{.00}\text{ g He}\,\times{}\,\frac{\text{1 mol He}}{4.00\text{ g He}}=1.00\text{ mol He and 5}\text{.0}\text{ g Ne}\,\times{}\,\frac{\text{1 mol Ne}}{20.0\text{ g Ne}}=0.25\text{ mol Ne}
$$

The total number of moles is the sum of the two mole amounts:

$$
\text{total moles = 1.00 mol + 0.025 mol = 1.25 mol}
$$

The mole fractions are simply the ratio of each mole amount and the total number of moles, 1.25 mol:

$$
\begin{aligned}
{\chi{}}_{\text{He}}=\frac{1.00\,\text{mol}}{1.25\,\text{mol}}=0.800 \\
{\chi{}}_{\text{Ne}}=\frac{0.25\,\text{mol}}{1.25\,\text{mol}}=0.200
\end{aligned}
$$

The sum of the mole fractions equals exactly 1.

For gases, there is another way to determine the mole fraction. When gases have the same volume and temperature (as they would in a mixture of gases), the number of moles is proportional to partial pressure, so the mole fractions for a gas mixture can be determined by taking the ratio of partial pressure to total pressure:

$$
{\chi{}}_{\text{i}}=\frac{{P}_{\text{i}}}{{P}_{\text{tot}}}
$$

This expression allows us to determine mole fractions without calculating the moles of each component directly.

```{exercise}
:label: ex:ball-ch06-s06-n05

**Example 18**

A container has a mixture of He at 0.80 atm and Ne at 0.60 atm. What are the mole fractions of each component?
```

```{solution} ex:ball-ch06-s06-n05
:label: sol:ball-ch06-s06-n05
:class: dropdown

According to Dalton’s law, the total pressure is the sum of the partial pressures:

$P_{\text{tot}}\text{ = 0.80 atm + 0.60 atm = 1.40 atm}$

The mole fractions are the ratios of the partial pressure of each component and the total pressure:

$$
\begin{aligned}
{\chi{}}_{\text{He}}=\frac{0.80\text{ atm}}{\text{1}\text{.40 atm}}=0.57 \\
{\chi{}}_{\text{Ne}}=\frac{0.60\text{ atm}}{\text{1}\text{.40 atm}}=0.43
\end{aligned}
$$

Again, the sum of the mole fractions is exactly 1.
```

```{exercise}
:label: ex:ball-ch06-s06-n05-ty2

**Test Yourself**

What are the mole fractions when 0.65 atm of O<sub>2</sub> and 1.30 atm of N<sub>2</sub> are mixed in a container?
```

```{solution} ex:ball-ch06-s06-n05-ty2
:label: sol:ball-ch06-s06-n05-ty2
:class: dropdown

${\chi{}}_{{\text{O}}_{\text{2}}}=0.\text{33};\,{\chi{}}_{{\text{N}}_{\text{2}}}=0.\text{67}$
```

```{tip} Food and Drink App: Carbonated Beverages

Carbonated beverages—sodas, beer, sparkling wines—have one thing in common: they have CO<sub>2</sub> gas dissolved in them in such sufficient quantities that it affects the drinking experience. Most people find the drinking experience pleasant—indeed, in the United States alone, over 1.5 × 10<sup>9</sup> gal of soda are consumed each year, which is almost 50 gal per person! This figure does not include other types of carbonated beverages, so the total consumption is probably significantly higher.

All carbonated beverages are made in one of two ways. First, the flat beverage is subjected to a high pressure of CO<sub>2</sub> gas, which forces the gas into solution. The carbonated beverage is then packaged in a tightly-sealed package (usually a bottle or a can) and sold. When the container is opened, the CO<sub>2</sub> pressure is released, resulting in the well-known *hiss* of an opening container, and CO<sub>2</sub> bubbles come out of solution. This must be done with care: if the CO<sub>2</sub> comes out too violently, a mess can occur!

The second way a beverage can become carbonated is by the ingestion of sugar by yeast, which then generates CO<sub>2</sub> as a digestion product. This process is called *fermentation*. The overall reaction is

$\text{C}_{6}\text{H}_{12}\text{O}_{6}\text{(aq) }\rightarrow{}\text{ 2C}_{2}\text{H}_{5}\text{OH(aq) + 2CO}_{2}\text{(aq)}$

When this process occurs in a closed container, the CO<sub>2</sub> produced dissolves in the liquid, only to be released from solution when the container is opened. Most fine sparkling wines and champagnes are turned into carbonated beverages this way. Less-expensive sparkling wines are made like sodas and beer, with exposure to high pressures of CO<sub>2</sub> gas.
```

```{figure} ../images/restored/soda-fountain.avif
:label: fig:ch06:carbon-dioxide-release
:enumerated: false
:alt: Foam spraying upward from a bottle of Diet Coke after Mentos are added.
:align: center
:width: 70%

**Rapid Release of Dissolved Gas.** Adding Mentos to a carbonated drink provides sites where bubbles can form rapidly. The resulting fountain illustrates how quickly dissolved carbon dioxide can leave a liquid.

Credits: [Diet Coke Mentos — Michael Murphy](https://commons.wikimedia.org/wiki/File:Diet_Coke_Mentos.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Images resized for the web.
```

(review-06-s06-takeaway)=
## Review

```{important} Key Takeaways

- The pressure of a gas in a gas mixture is termed the *partial pressure*.
- Dalton’s law of partial pressures says that the total pressure in a gas mixture is the sum of the individual partial pressures.
- Collecting gases over water requires that we take the vapor pressure of water into account.
- Mole fraction is another way to express the amounts of components in a mixture.
```

(review-06-s06)=
## Exercises

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa01

**Exercise 1.**

What is the total pressure of a gas mixture containing these partial pressures: ${P}_{{\text{N}}_{2}}=0.78\text{ atm}$, ${P}_{{\text{H}}_{2}}=0.33\text{ atm}$, and ${P}_{{\text{O}}_{2}}=1.59\text{ atm}$?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa01
:label: sol:ball-ch06-s06-qs01-qd01-qa01
:class: dropdown

2.70 atm
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa02

**Exercise 2.**

What is the total pressure of a gas mixture containing these partial pressures: *P*<sub>Ne</sub> = 312 torr, *P*<sub>He</sub> = 799 torr, and *P*<sub>Ar</sub> = 831 torr?
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa03

**Exercise 3.**

In a gas mixture of He and Ne, the total pressure is 335 torr and the partial pressure of He is 0.228 atm. What is the partial pressure of Ne?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa03
:label: sol:ball-ch06-s06-qs01-qd01-qa03
:class: dropdown

162 torr, or 0.213 atm
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa04

**Exercise 4.**

In a gas mixture of O<sub>2</sub> and N<sub>2</sub>, the total pressure is 2.66 atm and the partial pressure of O<sub>2</sub> is 888 torr. What is the partial pressure of N<sub>2</sub>?
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa05

**Exercise 5.**

A 3.55 L container has a mixture of 56.7 g of Ar and 33.9 g of He at 33°C. What are the partial pressures of the gases and the total pressure inside the container?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa05
:label: sol:ball-ch06-s06-qs01-qd01-qa05
:class: dropdown

*P*<sub>Ar</sub> = 10.0 atm; *P*<sub>He</sub> = 59.9 atm; *P*<sub>tot</sub> = 69.9 atm
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa06

**Exercise 6.**

A 772 mL container has a mixture of 2.99 g of H<sub>2</sub> and 44.2 g of Xe at 388 K. What are the partial pressures of the gases and the total pressure inside the container?
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa07

**Exercise 7.**

A sample of O<sub>2</sub> is collected over water in a 5.00 L container at 20°C. If the total pressure is 688 torr, how many moles of O<sub>2</sub> are collected?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa07
:label: sol:ball-ch06-s06-qs01-qd01-qa07
:class: dropdown

0.183 mol
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa08

**Exercise 8.**

A sample of H<sub>2</sub> is collected over water in a 3.55 L container at 50°C. If the total pressure is 445 torr, how many moles of H<sub>2</sub> are collected?
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa09

**Exercise 9.**

A sample of CO is collected over water in a 25.00 L container at 5°C. If the total pressure is 0.112 atm, how many moles of CO are collected?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa09
:label: sol:ball-ch06-s06-qs01-qd01-qa09
:class: dropdown

0.113 mol
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa10

**Exercise 10.**

A sample of NO<sub>2</sub> is collected over water in a 775 mL container at 25°C. If the total pressure is 0.990 atm, how many moles of NO<sub>2</sub> are collected?
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa11

**Exercise 11.**

A sample of NO is collected over water in a 75.0 mL container at 25°C. If the total pressure is 0.495 atm, how many grams of NO are collected?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa11
:label: sol:ball-ch06-s06-qs01-qd01-qa11
:class: dropdown

0.0440 g
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa12

**Exercise 12.**

A sample of ClO<sub>2</sub> is collected over water in a 0.800 L container at 15°C. If the total pressure is 1.002 atm, how many grams of ClO<sub>2</sub> are collected?
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa13

**Exercise 13.**

Determine the mole fractions of each component when 44.5 g of He is mixed with 8.83 g of H<sub>2</sub>.
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa13
:label: sol:ball-ch06-s06-qs01-qd01-qa13
:class: dropdown

${\chi{}}_{\text{He}}=0.\text{718}$; ${\chi{}}_{{\text{H}}_{\text{2}}}=0.\text{282}$
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa14

**Exercise 14.**

Determine the mole fractions of each component when 9.33 g of SO<sub>2</sub> is mixed with 13.29 g of SO<sub>3</sub>.
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa15

**Exercise 15.**

In a container, 4.56 atm of F<sub>2</sub> is combined with 2.66 atm of Cl<sub>2</sub>. What are the mole fractions of each component?
```

```{solution} ex:ball-ch06-s06-qs01-qd01-qa15
:label: sol:ball-ch06-s06-qs01-qd01-qa15
:class: dropdown

${\chi{}}_{{\text{F}}_{\text{2}}}=0.\text{632}$; ${\chi{}}_{{\text{Cl}}_{\text{3}}}=0.\text{368}$
```

```{exercise}
:label: ex:ball-ch06-s06-qs01-qd01-qa16

**Exercise 16.**

In a container, 77.3 atm of SiF<sub>4</sub> are mixed with 33.9 atm of O<sub>2</sub>. What are the mole fractions of each component?
```
