# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing codebase: Vite + React 19 + TypeScript (React Compiler enabled, oxlint). Keep it. No router, UI library, or styling framework is installed yet; those remain open.

## Users

Primary: girls in Spanish primary school (Educación Primaria, 1.º to 6.º, roughly ages 6 to 12), starting with the maker's own daughters and classmates from their school. They use it on a computer or tablet to learn and practise maths. Reading ability and attention span vary a lot across the age range.

Secondary (implied, to confirm): parents or the maker, who set it up and can see scores and achievements.

## Product Purpose

Maty is a maths learning and practice app. Content is segmented by Spanish primary course (1.º to 6.º). Within each course, children open modules. Each module first explains a process through animations, then generates exercises for practice. A system of achievements and scores rewards progress, and scores and achievements can be shared or seen by others.

Success: a child can pick up her course's module on her own, understand the process from the animation, practise until it sticks, and want to come back.

## Positioning

A personal, school-sized project built around the Spanish primary curriculum by course, with animated explanations before practice. Not a generic global maths game. Further differentiators are not yet stated.

## Operating Context

- Used on desktop/laptop and tablet (touch must work). Phone is not named as a target.
- Spanish-language product; all UI copy and content in Spanish (es-ES).
- Used by young children, likely at home and possibly alongside school work.
- Exercises are generated, not a fixed bank.

## Capabilities and Constraints

- Course selector: 1.º to 6.º Primaria.
- Modules per course, each with an animated explanation, then generated exercises.
- Achievements and scores, viewable and shareable.
- Undecided: user accounts and persistence, backend, how sharing works and who can see what (privacy for minors matters), exact curriculum module lists per course, difficulty progression, and whether adults get a separate view.

## Brand Commitments

Name: Maty. The experience must not overwhelm children of these ages or distract them excessively from the maths, yet must not look boring or overly adult. No other visual direction has been committed.

## Evidence on Hand

None beyond the Vite starter. No curriculum content, animations, copy, logo, or user research exist in the repo. Do not fabricate testimonials, usage numbers, or curriculum claims.

## Product Principles

1. The maths comes first: motivation features support practice and never compete with it.
2. Calm but alive: age-appropriate warmth and playfulness without overload or noise.
3. Explain, then practise: every module teaches visually before it tests.
4. Rewards recognise effort and progress, not only speed or perfect scores.
5. Children are minors: sharing and visibility default to the safest option.

## Accessibility & Inclusion

Targets young readers with a wide range of reading levels, so copy must be short and simple. Touch targets must suit tablets and children's hands. No product-specific standard has been set; apply sensible WCAG AA defaults, including reduced-motion support given the animation-heavy explanations.
