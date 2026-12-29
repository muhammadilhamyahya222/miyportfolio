---
key: genetic-schedule
featured: true
order: 2
caption: "Course Scheduler"
tags: "Laravel, MySQL, Genetic Algorithm"
text: "My final project: cutting university faculty timetabling from 2 weeks to ~3 minutes with automated conflict-free scheduling."
image: "/img/projects/genetic-1.png"
image2: "/img/projects/genetic-2.png"
url: "https://github.com/muhammadilhamyahya222/genetic-algorithm-schedule"
---

## Background & Problem

At the Faculty of Computer Science, Universitas Jember—home to three study programs (**Information Systems, Information Technology, and Informatics**)—course scheduling was still handled manually in Microsoft Excel. Balancing lecturer availability, rooms, days, and time slots took up to **two weeks**, remained prone to conflicts, and frequently required revisions.

For my undergraduate thesis, I built a web-based scheduling system to automate that workflow using **Odd Semester 2024/2025 course data** (in-person classes).

## Methodology & System Architecture

The research followed a **Research and Development (R&D)** approach with the **Waterfall SDLC** model—covering requirements analysis, UML/ERD system design, implementation, and alpha/beta testing.

Built with **PHP (Laravel)** following the **MVC architecture** and a **MySQL** database, the platform runs responsively in any browser without extra installation. Key capabilities include:

* **Master Data Management (CRUD):** Full management for Study Programs, Courses, Lecturers, Classes, Course Offerings, Rooms, Days, Hours, and Time Slots.
* **Automated Schedule Generator:** Runs the Genetic Algorithm with an optional toggle to inspect the iteration process.
* **Excel Export (`.xlsx`):** Allows administrative staff to download finalized schedules directly in Microsoft Excel format.

## Genetic Algorithm Implementation

Each **individual** represents a complete candidate timetable made up of chromosomes with three core genes: **Course Assignment** (course, lecturer, class), **Room**, and **Time Slot** (day and hour combination).

The optimization cycle runs across five stages:

1. **Constrained Initialization:** Initial individuals are generated with baseline constraints rather than pure randomness to keep early conflicts manageable and reduce computational overhead.
2. **Fitness Evaluation:** Every candidate schedule is scored by counting penalties across **Lecturer Clashes (CD)**, **Room Clashes (CR)**, and **Time Clashes (CJ)**—reaching **`fitness = 1`** when completely conflict-free.
3. **Selection (Roulette Wheel):** Higher-fitness individuals receive a greater probability of being selected as parents.
4. **Crossover (One-Cut-Point):** Selected parent pairs swap segments at a random cut point to create new offspring.
5. **Mutation & Elitism:** Conflicting chromosomes are repaired by assigning valid rooms/time slots alongside small random mutations. **Elitism** preserves the best individual so high-quality solutions are never lost across generations.

## Parameter Tuning & Testing Results

Testing was carried out in two phases: **Alpha Testing** (black-box functional testing and algorithm parameter tuning) and **Beta Testing** through semi-structured interviews with faculty administrative staff. Parameter tuning ran on a controlled local setup (Acer E5-476G, Intel Core i5 8th Gen, 8GB RAM, PHP 8.2.4), testing each configuration 3 times.

The optimal configuration identified was:

| Parameter | Optimal Value | Result |
| :--- | :--- | :--- |
| **Population Size** | `6` individuals | 100% success rate with the fastest average runtime (168.16s) |
| **Max Generations** | `10` | Achieved consistent convergence without excessive runtime |
| **Crossover Rate** | `0.75` (75%) | Best balance between exploration and preserving good genes |
| **Mutation Rate** | `0.01` (1%) | The only mutation rate achieving a 100% success rate |

Using these defaults, the system consistently generated **conflict-free timetables (`fitness = 1`)**.

## Impact & Outcome

Beta testing confirmed that the system drastically reduced timetabling time from **two weeks** of manual Excel work down to **approximately three minutes (168.16 seconds)**. 

Alongside actionable feedback for future iterations—such as refining Excel export layouts and supporting team-teaching lecturer splits—this thesis project earned me an **A on my defense**.