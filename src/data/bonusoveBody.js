// ============================================================================
// BONUSOVÉ BODY A KATEGORIE (KAHOOT! A AKTIVITA V HODINĚ)
// Pravidlo: Za každé 2 body získává student známku 1 (jedničku)
// ============================================================================
export const INITIAL_BONUS_DATA = {
  "pointsPerGrade": 2,
  "classes": [
    {
      "id": "1D",
      "name": "1.D",
      "topics": [
        {
          "id": "t1",
          "name": "HW hard"
        },
        {
          "id": "t2",
          "name": "HW"
        },
        {
          "id": "t3",
          "name": "OS"
        },
        {
          "id": "t4",
          "name": "HW para 1"
        },
        {
          "id": "t5",
          "name": "hw para 2"
        },
        {
          "id": "t6",
          "name": "HW poznav"
        },
        {
          "id": "t7",
          "name": "Sítě úvod"
        },
        {
          "id": "t8",
          "name": "Sítě HW a coms"
        }
      ],
      "students": [
        {
          "id": "1d-s1",
          "name": "Liška Hynek",
          "points": {
            "t1": 0,
            "t2": 1,
            "t3": 1,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1d-s2",
          "name": "Mlejnská Marie",
          "points": {
            "t1": 0,
            "t2": 1,
            "t3": 1,
            "t4": 1,
            "t5": 0,
            "t6": 0,
            "t7": 1,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1d-s3",
          "name": "Pěnkavová Zuzana",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 1,
            "t8": 0
          },
          "givenGrades": 1
        },
        {
          "id": "1d-s4",
          "name": "Pleskot Petr",
          "points": {
            "t1": 0,
            "t2": 1,
            "t3": 1,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 1,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1d-s5",
          "name": "Pristášová Barbora",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 1
        },
        {
          "id": "1d-s6",
          "name": "Sedláčková Nela",
          "points": {
            "t1": 1,
            "t2": 1,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 1
        },
        {
          "id": "1d-s7",
          "name": "Sofronová Eliška",
          "points": {
            "t1": 1,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1d-s8",
          "name": "Svatková Vanda",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 1,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 1,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1d-s9",
          "name": "Sýkorová Vendula",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1d-s10",
          "name": "Šimáková Johana",
          "points": {
            "t1": 1,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 1,
            "t8": 0
          },
          "givenGrades": 1
        },
        {
          "id": "1d-s11",
          "name": "Špačková Dora",
          "points": {
            "t1": 1,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 1
        },
        {
          "id": "1d-s12",
          "name": "Štychová Anežka",
          "points": {
            "t1": 1,
            "t2": 1,
            "t3": 0,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1d-s13",
          "name": "Vlčková Tereza",
          "points": {
            "t1": 0,
            "t2": 1,
            "t3": 1,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 1,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1d-s14",
          "name": "Wojnar Karolina",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 1
        }
      ]
    },
    {
      "id": "1C",
      "name": "1.C",
      "topics": [
        {
          "id": "t1",
          "name": "HW hard"
        },
        {
          "id": "t2",
          "name": "HW"
        },
        {
          "id": "t3",
          "name": "OS"
        },
        {
          "id": "t4",
          "name": "HW para 1"
        },
        {
          "id": "t5",
          "name": "hw para 2"
        },
        {
          "id": "t6",
          "name": "HW poznav"
        },
        {
          "id": "t7",
          "name": "Sítě úvod"
        },
        {
          "id": "t8",
          "name": "Sítě HW a coms"
        }
      ],
      "students": [
        {
          "id": "1c-s1",
          "name": "Berdych Jonáš",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s2",
          "name": "Celler Jan",
          "points": {
            "t1": 0,
            "t2": 1,
            "t3": 1,
            "t4": 0,
            "t5": 1,
            "t6": 1,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1c-s3",
          "name": "Fidra Sebastián",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s4",
          "name": "Hartmann Ondřej",
          "points": {
            "t1": 0,
            "t2": 1,
            "t3": 1,
            "t4": 1,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 2
        },
        {
          "id": "1c-s5",
          "name": "Hinštová Adéla",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s6",
          "name": "Kanka Martin",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 1,
            "t5": 0,
            "t6": 1,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 1
        },
        {
          "id": "1c-s7",
          "name": "Lišková Žofie",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s8",
          "name": "Nurkovič Samuel",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s9",
          "name": "Otevřelová Michaela",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s10",
          "name": "Peterka Jan",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 1,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s11",
          "name": "Prokop Vojtěch",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s12",
          "name": "Romanyšyn Sofie",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s13",
          "name": "Strašek Oskar",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 0,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s14",
          "name": "Švarcová Natálie",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        },
        {
          "id": "1c-s15",
          "name": "Zámečníková Veronika",
          "points": {
            "t1": 0,
            "t2": 0,
            "t3": 0,
            "t4": 0,
            "t5": 1,
            "t6": 0,
            "t7": 0,
            "t8": 0
          },
          "givenGrades": 0
        }
      ]
    }
  ]
};
