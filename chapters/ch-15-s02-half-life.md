---
downloads:
  - file: ../exports/ch-15.pdf
    title: Download chapter PDF
    static: true
title: "15.2 Half-Life"
---

(sec:ch15:s02)=

# 15.2 Half-Life

[Key Takeaways](#review-15-s02-takeaway) · [Exercises](#review-15-s02)

```{note} Learning Objectives

1. Define *half-life*.
2. Determine the amount of radioactive substance remaining after a given number of half-lives.
```

Whether or not a given isotope is radioactive is a characteristic of that particular isotope. Some isotopes are stable indefinitely, while others are radioactive and decay through a characteristic form of emission. As time passes, less and less of the radioactive isotope will be present, and the level of radioactivity decreases. An interesting and useful aspect of radioactive decay is **half-life** (*The amount of time it takes for one-half of a radioactive isotope to decay.*), which is the amount of time it takes for one-half of a radioactive isotope to decay. The half-life of a specific radioactive isotope is constant; it is unaffected by conditions and is independent of the initial amount of that isotope.

Consider the following example. Suppose we have 100.0 g of tritium (a radioactive isotope of hydrogen). It has a half-life of 12.3 y. After 12.3 y, half of the sample will have decayed from hydrogen-3 to helium-3 by emitting a beta particle, so that only 50.0 g of the original tritium remains. After another 12.3 y—making a total of 24.6 y—another half of the remaining tritium will have decayed, leaving 25.0 g of tritium. After another 12.3 y—now a total of 36.9 y—another half of the remaining tritium will have decayed, leaving 12.5 g. This sequence of events is illustrated in {ref}`Figure 15.1 "Radioactive Decay" <fig:ch15:s02:f01>`.

```{figure} ../images/figures/b74c214add9ab54e095294c9b55c73fe.avif
:label: fig:ch15:s02:f01
:alt: "Radioactive Decay. During each successive half-life, half of the initial amount will radioactively decay."
:align: center
:width: 85%

Radioactive Decay. During each successive half-life, half of the initial amount will radioactively decay.
```

We can determine the amount of a radioactive isotope remaining after a given number of half-lives by using the following expression:

$$
\text{amount remaining}=\text{initial amount}\times{}{(\frac{1}{2})}^{n}
$$

where *n* is the number of half-lives. This expression works even if the number of half-lives is not a whole number.

```{exercise}
:label: ex:ball-ch15-s02-n02

**Example 3**

The half-life of fluorine-20 is 11.0 s. If a sample initially contains 5.00 g of fluorine-20, how much remains after 44.0 s?
```

```{solution} ex:ball-ch15-s02-n02
:label: sol:ball-ch15-s02-n02
:class: dropdown

If we compare the time that has passed to the isotope’s half-life, we note that 44.0 s is exactly 4 half-lives, so using the previous expression, *n* = 4. Substituting and solving results in the following:

$$
\begin{aligned}
\text{amount remaining }=\,5.00\,\text{g}\times{}{(\frac{1}{2})}^{4} \\
\text{amount remaining}=5.00\,\text{g}\times{}\frac{1}{16} \\
\text{amount remaining}=0.313\,\text{g}
\end{aligned}
$$

Less than one-third of a gram of fluorine-20 remains.
```

```{exercise}
:label: ex:ball-ch15-s02-n02-ty2

**Test Yourself**

The half-life of titanium-44 is 60.0 y. A sample of titanium contains 0.600 g of titanium-44. How much remains after 240.0 y?
```

```{solution} ex:ball-ch15-s02-n02-ty2
:label: sol:ball-ch15-s02-n02-ty2
:class: dropdown

0.0375 g
```

Half-lives of isotopes range from fractions of a microsecond to billions of years. {ref}`Table 15.2 "Half-Lives of Various Isotopes" <tbl:ch15:s02:t01>` lists the half-lives of some isotopes.

```{table} Half-Lives of Various Isotopes
:label: tbl:ch15:s02:t01

| Isotope | Half-Life |
| --- | --- |
| <sup>3</sup>H | 12.3 y |
| <sup>14</sup>C | 5730 y |
| <sup>40</sup>K | 1.26 × 10<sup>9</sup> y |
| <sup>51</sup>Cr | 27.70 d |
| <sup>90</sup>Sr | 29.1 y |
| <sup>131</sup>I | 8.04 d |
| <sup>222</sup>Rn | 3.823 d |
| <sup>235</sup>U | 7.04 × 10<sup>8</sup> y |
| <sup>238</sup>U | 4.47 × 10<sup>9</sup> y |
| <sup>241</sup>Am | 432.7 y |
| <sup>248</sup>Bk | 23.7 h |
| <sup>260</sup>Sg | 4 ms |
```

```{tip} Chemistry Is Everywhere: Radioactive Elements in the Body

You may not think of yourself as radioactive, but you are. A small portion of certain elements in the human body are radioactive and constantly undergo decay. The following table summarizes radioactivity in the normal human body.

| Radioactive Isotope | Half-Life (y) | Isotope Mass in the Body (g) | Activity in the Body (decays/s) |
| --- | --- | --- | --- |
| <sup>40</sup>K | 1.26 × 10<sup>9</sup> | 0.0164 | 4,340 |
| <sup>14</sup>C | 5,730 | 1.6 × 10<sup>−8</sup> | 3,080 |
| <sup>87</sup>Rb | 4.9 × 10<sup>10</sup> | 0.19 | 600 |
| <sup>210</sup>Pb | 22.3 | 5.4 × 10<sup>−10</sup> | 15 |
| <sup>3</sup>H | 12.3 | 2 × 10<sup>−14</sup> | 7 |
| <sup>238</sup>U | 4.47 × 10<sup>9</sup> | 1 × 10<sup>−4</sup> | 5 |
| <sup>228</sup>Ra | 5.76 | 4.6 × 10<sup>−14</sup> | 5 |
| <sup>226</sup>Ra | 1,620 | 3.6 × 10<sup>−11</sup> | 3 |

The average human body experiences about 8,000 radioactive decays/s.

Most of the radioactivity in the human body comes from potassium-40 and carbon-14. Potassium and carbon are two elements that we absolutely cannot live without, so unless we can remove all the radioactive isotopes of these elements, there is no way to escape at least some radioactivity. There is debate about which radioactive element is more problematic. There is more potassium-40 in the body than carbon-14, and it has a much longer half-life. Potassium-40 also decays with about 10 times more energy than carbon-14, making each decay potentially more problematic. However, carbon is the element that makes up the backbone of most living molecules, making carbon-14 more likely to be present around important molecules, such as proteins and DNA molecules. Most experts agree that while it is foolhardy to expect absolutely no exposure to radioactivity, we can and should minimize exposure to excess radioactivity.
```

The amount remaining can also be calculated from the elapsed time directly, without first converting that time into a number of half-lives. The equation is

$$
\text{amount remaining = (amount initially) }\times{}\,{e}^{-0.693t/{t}_{1/2}}
$$

where *e* is the base of natural logarithms (2.71828182…), *t* is the elapsed time, and *t*<sub>1/2</sub> is the half-life of the radioactive isotope. The variables *t* and *t*<sub>1/2</sub> should have the same units of time, and you may need to make sure you know how to evaluate natural-logarithm powers on your calculator (for many calculators, there is an “inverse logarithm” function that you can use; consult your instructor if you are not sure how to use your calculator). This is the same relationship as the expression above, with *n* = *t* / *t*<sub>1/2</sub>. The elapsed time does not have to be an exact multiple of the half-life.

```{exercise}
:label: ex:ball-ch15-s02-n04

**Example 4**

The half-life of fluorine-20 is 11.0 s. If a sample initially contains 5.00 g of fluorine-20, how much remains after 60.0 s?
```

```{solution} ex:ball-ch15-s02-n04
:label: sol:ball-ch15-s02-n04
:class: dropdown

Although similar to Example 3, the amount of time is not an exact multiple of a half-life. Here we identify the initial amount as 5.00 g, *t* = 60.0 s, and *t*<sub>1/2</sub> = 11.0 s. Substituting into the equation:

$\text{amount remaining = (5.00 g) }\times{}\text{ }e^{-\text{(0.693)(60.0 s)/11.0 s}}$

Evaluating the exponent (and noting that the *s* units cancel), we get

$\text{amount remaining = (5.00 g) }\times{}\text{ }e^{-3.78}$

Solving, the amount remaining is 0.114 g. (You may want to verify this answer to confirm that you are using your calculator properly.)
```

```{exercise}
:label: ex:ball-ch15-s02-n04-ty2

**Test Yourself**

The half-life of titanium-44 is 60.0 y. A sample of titanium contains 0.600 g of titanium-44. How much remains after 100.0 y?
```

```{solution} ex:ball-ch15-s02-n04-ty2
:label: sol:ball-ch15-s02-n04-ty2
:class: dropdown

0.189 g
```

(review-15-s02-takeaway)=
## Review

```{important} Key Takeaways

- Natural radioactive processes are characterized by a half-life, the time it takes for half of the material to decay radioactively.
- The amount of material left over after a certain number of half-lives can be easily calculated.
```

(review-15-s02)=
## Exercises

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa01

**Exercise 1.**

Do all isotopes have a half-life? Explain your answer.
```

```{solution} ex:ball-ch15-s02-qs01-qd01-qa01
:label: sol:ball-ch15-s02-qs01-qd01-qa01
:class: dropdown

Only radioactive isotopes have a half-life.
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa02

**Exercise 2.**

Which is more radioactive—an isotope with a long half-life or an isotope with a short half-life?
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa03

**Exercise 3.**

How long does it take for 1.00 g of palladium-103 to decay to 0.125 g if its half-life is 17.0 d?
```

```{solution} ex:ball-ch15-s02-qs01-qd01-qa03
:label: sol:ball-ch15-s02-qs01-qd01-qa03
:class: dropdown

51.0 d
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa04

**Exercise 4.**

How long does it take for 2.00 g of niobium-94 to decay to 0.0625 g if its half-life is 20,000 y?
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa05

**Exercise 5.**

It took 75 y for 10.0 g of a radioactive isotope to decay to 1.25 g. What is the half-life of this isotope?
```

```{solution} ex:ball-ch15-s02-qs01-qd01-qa05
:label: sol:ball-ch15-s02-qs01-qd01-qa05
:class: dropdown

25 y
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa06

**Exercise 6.**

It took 49.2 s for 3.000 g of a radioactive isotope to decay to 0.1875 g. What is the half-life of this isotope?
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa07

**Exercise 7.**

The half-life of americium-241 is 432 y. If 2.6 × 10<sup>−7</sup> g of americium-241 is present in a smoke detector at the date of manufacture, what mass of americium-241 is present after 100.0 y? After 1,000.0 y?
```

```{solution} ex:ball-ch15-s02-qs01-qd01-qa07
:label: sol:ball-ch15-s02-qs01-qd01-qa07
:class: dropdown

2.2 × 10<sup>−7</sup> g; 5.2 × 10<sup>−8</sup> g
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa08

**Exercise 8.**

If the half-life of tritium (hydrogen-3) is 12.3 y, how much of a 0.00444 g sample of tritium is present after 5.0 y? After 250.0 y?
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa09

**Exercise 9.**

Explain why the amount left after 1,000.0 y in Exercise 7 is not one-tenth of the amount present after 100.0 y, despite the fact that the amount of time elapsed is 10 times as long.
```

```{solution} ex:ball-ch15-s02-qs01-qd01-qa09
:label: sol:ball-ch15-s02-qs01-qd01-qa09
:class: dropdown

Radioactive decay is an exponential process, not a linear process.
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa10

**Exercise 10.**

Explain why the amount left after 250.0 y in Exercise 8 is not one-fiftieth of the amount present after 5.0 y, despite the fact that the amount of time elapsed is 50 times as long.
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa11

**Exercise 11.**

An artifact containing carbon-14 contains 8.4 × 10<sup>−9</sup> g of carbon-14 in it. If the age of the artifact is 10,670 y, how much carbon-14 did it have originally? The half-life of carbon-14 is 5,730 y.
```

```{solution} ex:ball-ch15-s02-qs01-qd01-qa11
:label: sol:ball-ch15-s02-qs01-qd01-qa11
:class: dropdown

3.1 × 10<sup>−8</sup> g
```

```{exercise}
:label: ex:ball-ch15-s02-qs01-qd01-qa12

**Exercise 12.**

Carbon-11 is a radioactive isotope used in positron emission tomography (PET) scans for medical diagnosis. Positron emission is another, though rare, type of radioactivity. The half-life of carbon-11 is 20.3 min. If 4.23 × 10<sup>−6</sup> g of carbon-11 is left in the body after 4.00 h, what mass of carbon-11 was present initially?
```
