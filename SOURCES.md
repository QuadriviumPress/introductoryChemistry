# Sources and attribution

## Primary text

This MyST edition adapts the Saylor Academy HTML publication of *Introductory Chemistry*, version 1.0:

- HTML edition: [saylordotorg/text_introductory-chemistry](https://github.com/saylordotorg/text_introductory-chemistry)
- Reading copy: [Introductory Chemistry](https://saylordotorg.github.io/text_introductory-chemistry/index.html)
- Publisher of that HTML edition: Saylor Academy (2012)
- Upstream text: David W. Ball, *Introductory Chemistry*, version 1.0
- HTML maintenance: Andy Schmitz, [2012books.lardbucket.org](http://2012books.lardbucket.org)

The Saylor license page says the HTML text was adapted under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) “without attribution as requested by the work's original creator or licensor.” This edition still names David W. Ball. The source markup identifies the chapters as `ball-chNN`, public catalogs of this version name him as the author, and the Creative Commons license asks downstream users to credit the author. Recording that request does not remove the credit.

Share-alike applies. Adaptations of this edition, including this MyST text, stay under CC BY-NC-SA 3.0. Noncommercial terms apply to the textbook content. The page-build scripts copied from the QuadriviumPress MyST template remain under the MIT license in `LICENSE`.

## What changed in this edition

The wording, examples, exercises, and tables are the Saylor HTML text, converted to MyST Markdown, with documented corrections in the converter. Worked examples and end-of-section problems are `{exercise}` blocks. Answers that were present in the student HTML open in `{solution}` dropdowns. Even-numbered answers were empty in the source (marked instructor-only) and are still absent. Learning objectives, key takeaways, “Chemistry Is Everywhere,” and “Food and Drink App” notes use MyST callouts. Comparison with the original PDF identified 26 numbered figure omissions and 25 unnumbered image groups absent from the HTML edition. This edition supplies openly licensed alternatives for all of them, with new descriptive captions and resolved cross-references. Figure 9.1 now includes its missing salt panel. The appendix uses an updated periodic table, and the adjacent data table uses modern element names; its atomic-mass values remain those of the source edition. The original 38-Calorie exercise is phrased as a hypothetical because the replacement FDA label shows 230 Calories.

## Reference and definition review (2026-10-30)

This edition also updates dated definitions, references, and examples. The
file-scoped changes and their previous wording are recorded in
[`scripts/reference_updates.json`](https://github.com/QuadriviumPress/introductoryChemistry/blob/main/scripts/reference_updates.json). Conversion
reapplies them after restoring figures and reports an error if the source text
no longer matches. Historical examples remain historical, and numerical
exercises and available answers are updated together.

| Topic | Editorial change and source |
| --- | --- |
| Elements (§§1.1–1.2, 8.6) | Use 118 recognized elements and the name tennessine; see [IUPAC’s periodic table](https://iupac.org/what-we-do/periodic-table-of-elements/) and [2016 naming announcement](https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/). Remove moving discovery ages and unnecessary compound counts. |
| Mole (§5.2) | Use the exact Avogadro constant and the 2019 SI definition; distinguish pure carbon-12 from ordinary carbon and approximate molar-mass relationships from exact definitions. Source: [BIPM](https://www.bipm.org/en/si-base-units/mole). The counting analogy assumes 8.0 billion people and gives a recalculated 2.4 million years. |
| Measurements (§§2.2, 2.5) | Date Bolt’s and Bubka’s performances, replace the invalidated Libya temperature with the [WMO’s listed Death Valley observation](https://wmo.int/sites/default/files/2023-11/Table_Records_6Nov2023.pdf), recalculate the answer, and describe the Vostok observation as air temperature. Remove the inaccurate list of countries using Fahrenheit. |
| Shuttle (Chapter 4) | Describe the retired program in past tense and link to [NASA’s history](https://www.nasa.gov/space-shuttle/). |
| Food dyes (§8.4) | Present dyes as examples with distinct permitted uses, correct FD&C Red No. 3, and explain the [FDA’s 2025 revocation order and 2027/2028 deadlines](https://www.fda.gov/food/food-ingredients-packaging/fda-encourages-food-manufacturers-accelerate-phasing-out-use-fdc-red-no-3-foods-2027-deadline). |
| Sodium (§9.2) | Replace the 2010 USDA citation with [WHO’s sodium reference](https://www.who.int/news-room/fact-sheets/detail/sodium-reduction). Correct the definition and range of causes of hyponatremia using [MedlinePlus](https://medlineplus.gov/lab-tests/sodium-blood-test/). |
| Radiation (§15.3) | Distinguish activity, absorbed dose, equivalent dose, and effective dose using [FDA](https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/radiation-quantities-and-units) and [OSHA](https://www.osha.gov/ionizing-radiation/background). Replace the unsourced 358 mrem table with the [NRC’s explicitly dated US benchmark](https://www.nrc.gov/facilities-safety/radiation-protection/radiation-all-around-us/doses-in-our-daily-lives) (2006 exposure data, reported in 2009), and discuss the [2016 medical exposure update](https://pubs.rsna.org/doi/10.1148/radiol.2020192256) separately. These are dated population estimates, not claims of a current universal dose. Update the acute-effects table from [CDC](https://www.cdc.gov/radiation-emergencies/hcp/clinical-guidance/ars.html) and revise the dependent questions and answers. |
| Wine and fusion (§§15.4–15.5) | Use the calendar date of atmospheric testing rather than a moving wine-age cutoff. Explain [laboratory fusion ignition in December 2022](https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition), distinguishing laser energy delivered to the target from the facility’s total energy consumption and from electricity production. |

The review also removes an unnecessary 2009 soda sales statistic and uses HTTPS
for the appendix’s Ptable link. New source links were reviewed on 2026-10-30.

## Figures and external resources

Legacy figures are the JPEG and PNG files shipped in `saylordotorg/text_introductory-chemistry`, copied here under `images/figures/` without redrawing, apart from the converter's documented electronegativity and ionization-energy corrections. They follow the same CC BY-NC-SA 3.0 terms as the text. Their captions are the source captions. No embedded simulations or third-party interactive media are added in this conversion.

Replacement assets in `images/restored/` retain their individual CC BY, CC BY-SA, CC0, or public-domain terms, listed below and in their figure captions. They are separately licensed works included in this collection; the textbook's noncommercial license does not replace or restrict their licenses. Each source page records the original work and its license. All files were retrieved on 2026-10-30, resized or re-encoded for web display without content changes; the nucleotide diagram is Wikimedia's PNG rendering of an SVG. The replacement periodic table is the Wikimedia SVG with a white background added for legibility, under its CC BY 3.0 license. Share-alike image adaptations retain the indicated image license.

The Creative Commons badge on the license page is the badge from that repository (`shared/images/by-nc-sa.png`).

## Editorial review (2026-12-29)

Chapter 1 was reread. The corrections cover the definition of a compound, how
theories and laws differ, the freezing point of thermometer mercury, carbon
dioxide figures, the height of Mount Everest, image descriptions and three
small slips. One image description in Section 8.2 was cleaned of markup. All
are recorded in `scripts/reference_updates.json`.

Chapters 1–7 and Sections 8.1–8.3 were then proofread. Besides grammar and spelling, the corrections
cover the rounding rule in Section 2.3, the height of a mole of pennies
(Section 5.2), a total pressure labelled as partial (Section 6.6), the balloon
descent in Exercise 12 of Section 6.7, specific heat in the Section 7.2 and 7.3
exercises, and the corollary of Hess’s law cited in Section 7.5. They are
recorded in the same file.

## Figure audit and replacement credits (2026-10-30)

The first audit checked all 419 legacy image files against the Saylor HTML. The follow-up compared the [original PDF](https://2012books.lardbucket.org/pdfs/beginning-chemistry.pdf), including its raster-image inventory. It found omissions with no surviving HTML citation. All 102 numbered figures in the PDF are now represented; the 26 missing numbered figures and 25 missing unnumbered image groups have openly licensed alternatives. The missing panel of Figure 9.1 is also restored. No stock photographs were copied from the original PDF.

The alternatives illustrate the same teaching topics; they are not presented as the original photographs. In particular, Figure 3.4 uses a documented training exercise rather than claiming to show the Tokyo attack, the microscopy group distinguishes scanning and transmission electron microscopy, and Figure 1.4 now shows an identified saline solution. The author portrait in omitted front matter is outside this figure-restoration scope. See [FIGURE-AUDIT.md](https://github.com/QuadriviumPress/introductoryChemistry/blob/main/FIGURE-AUDIT.md) for every location.

The 66 original replacement assets in `images/restored/` total approximately 14.9 MB and support 53 figure groups, including the repaired and updated figures. `manifest.json` records their creators, source and license URLs, changes, retrieval dates, delivered-file hashes, captions, alt text, insertion locations, and original PDF pages. `npm run convert` preserves these additions; `npm run verify` checks the files, hashes, figure placements, and displayed attribution.

| Figure or context | Replacement file | Work and creator | License |
| --- | --- | --- | --- |
| 1.1 — The Phases of Matter | `fig-1-1a.avif` | [Ice cubes on water — Cleiton Andrade from Alfenas, Brasil](https://commons.wikimedia.org/wiki/File:Ice_cubes_on_water.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 1.1 — The Phases of Matter | `fig-1-1b.avif` | [Glass of water — deavmi](https://commons.wikimedia.org/wiki/File:Glass_of_water.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1.1 — The Phases of Matter | `fig-1-1c.avif` | [Steaming Kettle - Boston, MA — Daderot](https://commons.wikimedia.org/wiki/File:Steaming_Kettle_-_Boston,_MA.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 1.2 — Chemical Properties | `fig-1-2.avif` | [Burning matchstick 2010 — Maja Dumat from Deutschland (Germany)](https://commons.wikimedia.org/wiki/File:Burning_matchstick_2010.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 1.3 — Physical Changes | `fig-1-3.avif` | [Eiswürfel auf Stein — ThoBel-0043](https://commons.wikimedia.org/wiki/File:Eisw%C3%BCrfel_auf_Stein.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| 1.4 — Types of Mixtures | `fig-1-4a.avif` | [Studentenfutter 01 — Thogru](https://commons.wikimedia.org/wiki/File:Studentenfutter_01.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 1.4 — Types of Mixtures | `saline-solution.avif` | [Saline solution — Pythones](https://commons.wikimedia.org/wiki/File:Saline_solution.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1.5 — Semimetals | `fig-1-5.avif` | [SiliconCroda — Enricoros at English Wikipedia](https://commons.wikimedia.org/wiki/File:SiliconCroda.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 1.8 — Defining a Law | `fig-1-8.avif` | [Speed Limit 20 sign on Commercial Drive, Southbridge, Massachusetts — Peter Cooper Jr.](https://commons.wikimedia.org/wiki/File:Speed_Limit_20_sign_on_Commercial_Drive,_Southbridge,_Massachusetts.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 2.1 — Using Scientific Notation | `fig-2-1.avif` | [Scientific notation in calculator display 16 — Thirunavukkarasye-Raveendran](https://commons.wikimedia.org/wiki/File:Scientific_notation_in_calculator_display_16.JPG) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| 2.2 — Scientific Notation on a Calculator | `fig-2-2.avif` | [Casio fx-991EX Scientific Calculator — David Wheatley](https://commons.wikimedia.org/wiki/File:Casio_fx-991EX_Scientific_Calculator.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 2.7 — Significant Figures | `fig-2-7.avif` | [Digital odometer 1987 Oldsmobile Toronado — Jacek Rużyczka](https://commons.wikimedia.org/wiki/File:Digital_odometer_1987_Oldsmobile_Toronado.JPG) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 3.5 — NaCl = Table Salt | `fig-3-5.avif` | [Table Salt (NaCl) Crystal — JJ Harrison ( https://www.jjharrison.com.au/ )](https://commons.wikimedia.org/wiki/File:Table_Salt_(NaCl)_Crystal.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 7.1 — Calories on Food Labels | `fig-7-1.png` | [FDA Nutrition Facts Label 2016 — U.S. Food and Drug Administration](https://commons.wikimedia.org/wiki/File:FDA_Nutrition_Facts_Label_2016.png) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 10.3 — Liquids and Gravity | `fig-10-3.avif` | [Water sphere aboard the International Space Station — NASA Johnson Space Center](https://commons.wikimedia.org/wiki/File:Iss072e069743_(Oct_19,_2024)_---_The_fingers_of_NASA_astronaut_and_Expedition_72_Flight_Engineer_Don_Pettit_are_refracted_in_this_sphere_of_water_in_the_microgravity_environment_of_the_International_Space_Station.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 10.10 — Effects of Surface Tension | `fig-10-10.avif` | [Water droplets leaf — Dhivya dhivi DJ](https://commons.wikimedia.org/wiki/File:Water_droplets_leaf.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 10.11 — Walking on Water | `fig-10-11.avif` | [Water strider on Natisone river — Vid Pogacnik](https://commons.wikimedia.org/wiki/File:Water_strider_on_Natisone_river.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 11.1 — Concentration in Commercial Applications | `fig-11-1.avif` | [Hydrogen Peroxide Bottle — ThatOneEli](https://commons.wikimedia.org/wiki/File:Hydrogen_Peroxide_Bottle.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 11.2 — Salt and Safety | `fig-11-2.avif` | [RoadSaltTrucks — James LeWorm](https://commons.wikimedia.org/wiki/File:RoadSaltTrucks.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 14.3 — Button Batteries | `fig-14-3.avif` | [Coin-cells — Gerhard H Wrodnigg](https://commons.wikimedia.org/wiki/File:Coin-cells.jpg) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5) |
| 14.4 — Lead Storage Batteries | `fig-14-4.avif` | [Cutaway view of a 1953 automotive lead-acid battery — National Institute of Standards and Technology Digital Collections, Gaithersburg, MD 20899](https://commons.wikimedia.org/wiki/File:Cutaway_view_of_a_1953_automotive_lead-acid_battery.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 15.2 — Detecting Radioactivity | `fig-15-2.avif` | [Geiger counter 2 — TimVickers](https://commons.wikimedia.org/wiki/File:Geiger_counter_2.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 16.1 — Three-Dimensional Representation of Methane | `fig-16-1.png` | [Methane-3D-balls — Ben Mills (Benjah-bmm27)](https://commons.wikimedia.org/wiki/File:Methane-3D-balls.png) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 16.2 — Combustion | `fig-16-2.avif` | [Gas stove burner flame — Lisafern](https://commons.wikimedia.org/wiki/File:Gas_stove_burner_flame.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 16.6 — Nucleotides | `fig-16-6.png` | [Nucleotide nucleoside general — Yikrazuul](https://commons.wikimedia.org/wiki/File:Nucleotide_nucleoside_general.svg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 1.7 — Chemistry in Real Life | `shampoo.avif` | [Green shampoo bottle — Mezoneni](https://commons.wikimedia.org/wiki/File:Green_shampoo_bottle.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1.7 — Chemistry in Real Life | `breakfast.avif` | [English breakfast from the Blue Lion Pub — RandomKatze](https://commons.wikimedia.org/wiki/File:English_breakfast_from_the_Blue_Lion_Pub.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| 1.7 — Chemistry in Real Life | `traffic.avif` | [Malaysia Federal Highway Traffic Jam — Countryball mys123](https://commons.wikimedia.org/wiki/File:Malaysia_Federal_Highway_Traffic_Jam.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| 2.8 — How Fast Is Fast? | `snail.avif` | [Cornu aspersum - December 2022 - Sarah Stierch — Missvain](https://commons.wikimedia.org/wiki/File:Cornu_aspersum_-_December_2022_-_Sarah_Stierch.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| 3.4 — Sarin and Sulfur Hexafluoride | `hazmat.avif` | [Medical decontamination exercise (8856731) — U.S. Army National Guard photo by Spc. Israel Fernandez](https://commons.wikimedia.org/wiki/File:Medical_decontamination_exercise_(8856731).jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 3.4 — Sarin and Sulfur Hexafluoride | `sf6.png` | [Sulfur-hexafluoride-3D-balls — Ben Mills (Benjah-bmm27)](https://commons.wikimedia.org/wiki/File:Sulfur-hexafluoride-3D-balls.png) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 3.4 — Sarin and Sulfur Hexafluoride | `switchgear.avif` | [SF6 Schaltanlage Schnittmodel Leistungsschalter — Photograph: wdwd](https://commons.wikimedia.org/wiki/File:SF6_Schaltanlage_Schnittmodel_Leistungsschalter.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 13.1 — Garden Equilibria | `hydrangea.avif` | [Hydrangea macrophylla pink and blue — Gustamons](https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_pink_and_blue.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| Unnumbered — Chemistry in the Natural World | `volcano.avif` | [Lava fountain at Kīlauea — USGS Hawaiian Volcano Observatory](https://commons.wikimedia.org/wiki/File:Lava_fountain_from_K%C4%ABlauea%27s_ongoing_summit_eruption_(96758).jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Carbonated Beverages | `carbonated-water.avif` | [Blue glass with carbonated water — W.carter](https://commons.wikimedia.org/wiki/File:Blue_glass_with_carbonated_water.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| Unnumbered — Cooking Temperatures | `oven-thermometer.avif` | [Oven thermometer 1 2017-07-24 — F ASTILY](https://commons.wikimedia.org/wiki/File:Oven_thermometer_1_2017-07-24.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Chemical Energy at Launch | `shuttle.avif` | [Final mission of Space Shuttle launches — Bill Ingalls](https://commons.wikimedia.org/wiki/File:Final_mission_of_Space_Shuttle_launches.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Mineral Deposits in Water Heaters | `water-heater.avif` | [Domestic water heater in Oak Hill, Virginia — Famartin](https://commons.wikimedia.org/wiki/File:2022-05-22_13_31_45_The_water_heater_closet_in_a_house_along_Tranquility_Court_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Water and Rock | `grand-canyon.avif` | [Grand Canyon view from Pima Point 2010 — Chensiyuan](https://commons.wikimedia.org/wiki/File:Grand_Canyon_view_from_Pima_Point_2010.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Stored Fuel | `propane.avif` | [Propane tank in a coastal scene - geograph.org.uk - 3058337 — C Michael Hogan](https://commons.wikimedia.org/wiki/File:Propane_tank_in_a_coastal_scene_-_geograph.org.uk_-_3058337.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| Unnumbered — Albuterol and Drug Purification | `albuterol-inhaler.avif` | [Albuterol Inhaler — ParentingPatch](https://commons.wikimedia.org/wiki/File:Albuterol_Inhaler.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Unnumbered — Albuterol and Drug Purification | `albuterol-structure.png` | [Salbutamol-2D-skeletal — Ben Mills (Benjah-bmm27)](https://commons.wikimedia.org/wiki/File:Salbutamol-2D-skeletal.png) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Hydrogen and the Hindenburg | `hindenburg-flight.avif` | [Hindenburg at Lakehurst — U.S. Navy, Bureau of Aeronautics](https://commons.wikimedia.org/wiki/File:Hindenburg_at_lakehurst.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Hydrogen and the Hindenburg | `hindenburg-fire.avif` | [Hindenburg disaster — Sam Shere](https://commons.wikimedia.org/wiki/File:Hindenburg_disaster.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Rapid Release of Dissolved Gas | `soda-fountain.avif` | [Diet Coke Mentos — Michael Murphy](https://commons.wikimedia.org/wiki/File:Diet_Coke_Mentos.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Unnumbered — Energy for Spaceflight | `saturn-v.avif` | [Apollo 11 Launch - GPN-2000-000630 — NASA](https://commons.wikimedia.org/wiki/File:Apollo_11_Launch_-_GPN-2000-000630.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Seeing Smaller Structures | `light-microscope.avif` | [Optical microscope nikon alphaphot — GcG(jawp)](https://commons.wikimedia.org/wiki/File:Optical_microscope_nikon_alphaphot.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Seeing Smaller Structures | `electron-microscope.avif` | [Scanning electron microscope - UFCH JH (2020) 01 — Tadeáš Bednarz](https://commons.wikimedia.org/wiki/File:Scanning_electron_microscope_-_UFCH_JH_(2020)_01.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Seeing Smaller Structures | `influenza.avif` | [Influenza A virus - negative stain image TEM — CDC / F. A. Murphy](https://commons.wikimedia.org/wiki/File:Influenza_A_virus_-_negative_stain_image_TEM.JPG) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Gas Discharge Lighting | `neon-sign.avif` | [Boulevard Hotel (Neon sign), Miami Beach — Photograph: Radomianin](https://commons.wikimedia.org/wiki/File:Boulevard_Hotel_(Neon_sign),_Miami_Beach.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Carbon in Diamond | `diamond.avif` | [Brillanten — Mario Sarto](https://commons.wikimedia.org/wiki/File:Brillanten.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Unnumbered — Glass Is a Solid | `window-cleaner.avif` | [Window Cleaner 22 — Gillfoto](https://commons.wikimedia.org/wiki/File:Window_Cleaner_22.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Water Beading on a Car | `car-droplets.avif` | [Water beads on a car — Shixart1985](https://commons.wikimedia.org/wiki/File:Water_beads_cover_the_surface_of_a_black_car_parked_outside_as_rain_falls_steadily.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| Unnumbered — Producing Salt | `salt-ponds.avif` | [Salt evaporation ponds, Swakopmund — Olga Ernst](https://commons.wikimedia.org/wiki/File:Salt_evaporation_ponds,_Swakopmund.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Seawater as a Solution | `ocean.avif` | [Pacific Ocean Beach-San Francisco — Yair Haklai](https://commons.wikimedia.org/wiki/File:Pacific_Ocean_Beach-San_Francisco.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Unnumbered — Preparing an IV Solution | `iv-preparation.avif` | [Intravenous solution preparation aboard USNS Mercy — U.S. Navy / Laurie Dexter](https://commons.wikimedia.org/wiki/File:Flickr_-_Official_U.S._Navy_Imagery_-_The_pharmacy_department_fills_an_intravenous_bag..jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Measuring a Titration | `titration.avif` | [Acid and Base Titration — Kengksn](https://commons.wikimedia.org/wiki/File:Acid_and_Base_Titration.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Salting Pasta Water | `pasta.avif` | [Pasta boiling — MarkTraceur](https://commons.wikimedia.org/wiki/File:Pasta_boiling.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Unnumbered — Examples of Acids and Bases | `vinegar.avif` | [White wine vinegar — Susan Slater](https://commons.wikimedia.org/wiki/File:White_wine_vinegar.avif) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Examples of Acids and Bases | `ammonia.avif` | [Ammonia solution (25-28%) — Leiem](https://commons.wikimedia.org/wiki/File:Ammonia_solution_(25-28%25).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Unnumbered — Corrosion of Steel | `rusted-bridge.avif` | [Rusting railway bridge, Blaenavon - geograph.org.uk - 2129405 — Jaggery](https://commons.wikimedia.org/wiki/File:Rusting_railway_bridge,_Blaenavon_-_geograph.org.uk_-_2129405.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| Unnumbered — A Smoke Alarm | `smoke-alarm.avif` | [Smokealarm — Hiya111](https://commons.wikimedia.org/wiki/File:Smokealarm.JPG) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| Unnumbered — Photosynthesis and Organic Matter | `wheat-field.avif` | [Wheat crop in an arable field - geograph.org.uk - 5044039 — Graham Robson](https://commons.wikimedia.org/wiki/File:Wheat_crop_in_an_arable_field_-_geograph.org.uk_-_5044039.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| 9.1 — Sodium + Chlorine = Sodium Chloride | `sodium.avif` | [Sodium — Greenhorn1](https://commons.wikimedia.org/wiki/File:Sodium.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 9.1 — Sodium + Chlorine = Sodium Chloride | `chlorine.avif` | [Chlorine-sample — Ben Mills (Benjah-bmm27)](https://commons.wikimedia.org/wiki/File:Chlorine-sample.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| 9.1 — Sodium + Chlorine = Sodium Chloride | `fig-3-5.avif` | [Table Salt (NaCl) Crystal — JJ Harrison ( https://www.jjharrison.com.au/ )](https://commons.wikimedia.org/wiki/File:Table_Salt_(NaCl)_Crystal.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Unnumbered — Periodic Table of the Elements | `periodic-table.svg` | [Periodic table large — Robert Campion (2012rc), with updates by Wikimedia Commons contributors](https://commons.wikimedia.org/wiki/File:Periodic_table_large.svg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |

### Web photographs for Figures 1.3 and 13.1

The ice cube and hydrangea photographs use AVIF copies generated with
`npx myst-tools photos images/restored/fig-1-3.avif images/restored/hydrangea.avif`.
The JPEG sources remain in the repository. The restoration manifest records
both checksums for each photograph. The credits and licenses above apply to
the web copies.
