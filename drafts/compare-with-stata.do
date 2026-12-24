* Stata side of "Why is my result different from Stata?"
* Needs an internet connection, and education-wages.csv in the current folder.
clear all
set more off

import delimited using "https://raw.githubusercontent.com/ningzhanglab/Python-for-Beginners/main/data/gapminder.csv", clear varnames(1)
generate double log_gdp = ln(gdp_pc)
encode country, generate(id)

* What should agree
regress life_exp log_gdp
regress life_exp log_gdp, vce(robust)
regress life_exp log_gdp, vce(cluster id)

* Fixed effects: same coefficient, different standard error
xtset id year
xtreg life_exp log_gdp, fe vce(cluster id)
areg life_exp log_gdp, absorb(id) vce(cluster id)
xtreg life_exp log_gdp i.year, fe vce(cluster id)
areg life_exp log_gdp i.year, absorb(id) vce(cluster id)

* Missing values in a condition
import delimited using "education-wages.csv", clear varnames(1)
generate double wage = hourly_wage
replace wage = . if wage == -99
count if wage > 25
count if wage > 25 & !missing(wage)

* Comparison group
generate level = strlower(strtrim(education))
encode level, generate(edu)
label list edu
regress wage i.edu
regress wage ib3.edu

* Short and long decimal numbers
generate float short = 0.1
generate double long_number = 0.1
count if short == 0.1
count if long_number == 0.1
