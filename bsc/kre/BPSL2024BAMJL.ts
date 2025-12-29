import {CourseNode} from "../../shared/types";
import { CurriculumEntry } from '../../shared/types';



export const BPSL2024BAMJL: CurriculumEntry = {
    curriculumData: {
        code: "BPSL2024BAMJL",
        name: "Pszichológia",
        schedule: "Levelező",
        validFrom: "2024/2025",
        allCredit: 180,
        compulsoryElectiveCredit: 12,
        ElectiveCredit: 12,
        major: "BSC"
    },
    courses: [
        {
            id: "BAAL0010",
            name: "Filozófiatörténet",
            credits: 2,
            evaluation: "v",
            category: "K",
            recommendedSemester: 1,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BAAL0020",
            name: "Egyházismeret",
            credits: 2,
            evaluation: "v",
            category: "K",
            recommendedSemester: 4,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BAAL0060",
            name: "Bevezetés a Biblia olvasásába",
            credits: 0,
            evaluation: "v",
            category: "K",
            recommendedSemester: 3,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BAAL2120",
            name: "Lélek és társadalom",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 5,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BAAL2140",
            name: "Kultúra és társadalomismeret",
            credits: 4,
            evaluation: "v",
            category: "K",
            recommendedSemester: 6,
            contactHours: 10,
            dependsOn: []
        },


        {
            id: "BPSL0120",
            name: "A pszichológia biológiai alapjai 1",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 1,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL0220",
            name: "A pszichológia biológiai alapjai 2",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 2,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL0170",
            name: "Bevezetés a pszichológiába, pszichológiatörténet",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 1,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL0141",
            name: "Matematikai statisztika 1. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 1,
            contactHours: 14,
            dependsOn: []
        },
        {
            id: "BPSL0151",
            name: "Matematikai statisztika 2. gyak. (Pszichológiai stat.gyak.)",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 2,
            contactHours: 14,
            dependsOn: []
        },


        {
            id: "BPSL1150",
            name: "Általános lélektan 1.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 1,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1151",
            name: "Általános lélektan 1. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 1,
            contactHours: 14,
            dependsOn: []
        },
        {
            id: "BPSL1250",
            name: "Általános lélektan 2.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 2,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1251",
            name: "Általános lélektan 2. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 2,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL1151",
                    type: "strong"
                }
            ]
        },
        {
            id: "BPSL1550",
            name: "Általános lélektan és Módszertan komplex vizsga",
            credits: 6,
            evaluation: "v",
            category: "K",
            recommendedSemester: 3,
            contactHours: 0,
            dependsOn: [
                {
                    id: "BPSL1150",
                    type: "strong"
                },
                {
                    id: "BPSL1250",
                    type: "strong"
                },
                {
                    id: "BPSL1251",
                    type: "strong"
                }
            ]
        },
        {
            id: "BPSL1450",
            name: "Általános lélektan műhelymunka",
            credits: 6,
            evaluation: "é",
            category: "KV",
            recommendedSemester: 4,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL4150",
                    type: "strong"
                },
                {
                    id: "BPSL1150",
                    type: "strong"
                },
                {
                    id: "BPSL1250",
                    type: "strong"
                }
            ]
        },
        {
            id: "BPSL1160",
            name: "Fejlődéslélektan, szocializáció 1",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 2,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1161",
            name: "Fejlődéslélektan, szocializáció 1. gyak",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 2,
            contactHours: 14,
            dependsOn: []
        },

        {
            id: "BPSL1260",
            name: "Fejlődéslélektan, szocializáció 2.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 3,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1261",
            name: "Fejlődéslélektan, szocializáció 2. gyak",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 3,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL1161",
                    type: "strong"
                }
            ]
        },
        {
            id: "BPSL1360",
            name: "Fejlődéslélektan, szocializáció 3.",
            credits: 2,
            evaluation: "v",
            category: "K",
            recommendedSemester: 4,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1560",
            name: "Fejlődéslélektan komplex vizsga",
            credits: 4,
            evaluation: "v",
            category: "K",
            recommendedSemester: 4,
            contactHours: 0,
            dependsOn: [
                {
                    id: "BPSL1160",
                    type: "weak"
                },
                {
                    id: "BPSL1260",
                    type: "weak"
                },
                {
                    id: "BPSL1360",
                    type: "weak"
                },
            ]
        },
        {
            id: "BPSL1460",
            name: "Fejlődéslélektan műhelymunka",
            credits: 6,
            evaluation: "é",
            category: "KV",
            recommendedSemester: 5,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL4150",
                    type: "strong"
                },
                {
                    id: "BPSL1160",
                    type: "strong"
                },
                {
                    id: "BPSL1260",
                    type: "strong"
                },
            ]
        },
        {
            id: "BPSL1170",
            name: "Szociálpszichológia 1.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 1,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1171",
            name: "Szociálpszichológia 1. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 1,
            contactHours: 14,
            dependsOn: []
        },
        {
            id: "BPSL1270",
            name: "Szociálpszichológia 2.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 2,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1271",
            name: "Szociálpszichológia 2. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 2,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL1171",
                    type: "strong"
                }
            ]
        },
        {
            id: "BPSL1571",
            name: "Szociálpszichológia konzultáció",
            credits: 2,
            evaluation: "é",
            category: "K",
            recommendedSemester: 3,
            contactHours: 30,
            dependsOn: []
        },
        {
            id: "BPSL1670",
            name: "Szociálpszichológia komplex vizsga",
            credits: 4,
            evaluation: "v",
            category: "K",
            recommendedSemester: 3,
            contactHours: 0,
            dependsOn: [
                {
                    id: "BPSL1170",
                    type: "weak"
                },
                {
                    id: "BPSL1270",
                    type: "weak"
                },
                {
                    id: "BPSL1271",
                    type: "weak"
                },
            ]
        },
        {
            id: "BPSL1470",
            name: "Szociálpszichológia műhelymunka",
            credits: 6,
            evaluation: "é",
            category: "KV",
            recommendedSemester: 4,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL4150",
                    type: "strong"
                },
                {
                    id: "BPSL1170",
                    type: "strong"
                },
                {
                    id: "BPSL1270",
                    type: "strong"
                },
            ]
        },
        {
            id: "BPSL1180",
            name: "Személyiséglélektan 1.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 3,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1181",
            name: "Személyiséglélektan 1. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 3,
            contactHours: 14,
            dependsOn: []
        },
        {
            id: "BPSL1280",
            name: "Személyiséglélektan 2.",
            credits: 3,
            evaluation: "v",
            category: "K",
            recommendedSemester: 4,
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1281",
            name: "Személyiséglélektan 2. gyak.",
            credits: 3,
            evaluation: "é",
            category: "K",
            recommendedSemester: 4,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL1181",
                    type: "strong"
                }
            ]
        },
        {
            id: "BPSL1480",
            name: "Személyiséglélektan műhelymunka",
            credits: 6,
            evaluation: "é",
            category: "KV",
            recommendedSemester: 5,
            contactHours: 14,
            dependsOn: [
                {
                    id: "BPSL4150",
                    type: "strong"
                },
                {
                    id: "BPSL1180",
                    type: "strong"
                },
                {
                    id: "BPSL1280",
                    type: "strong"
                },
            ]
        },
        {
            id: "BPSL1580",
            name: "Személyiséglélektan komplex vizsga",
            credits: 4,
            evaluation: "v",
            category: "K",
            recommendedSemester: 5,
            contactHours: 0,
            dependsOn: [
                {id: "BPSL1180", type: "weak"},
                {id: "BPSL1280", type: "weak"},
                {id: "BPSL1380", type: "weak"},
            ]
        },


        {
            id: "BPSL0110",
            name: "Anatómia és neurológia 1.",
            recommendedSemester: 1,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL4110",
            name: "Anatómia és neurológia 2.",
            recommendedSemester: 3,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: [
                {id: "BPSL0110", type: "strong"}
            ]
        },
        {
            id: "BPSL4150",
            name: "Pszichometria",
            recommendedSemester: 3,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: [
                {id: "BPSL1100", type: "weak"}
            ]
        },
        {
            id: "BPSL1100",
            name: "Pszichológiai kutatás módszertana",
            recommendedSemester: 2,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: [
                {id: "BPSL0141", type: "strong"}
            ]
        },
        {
            id: "BPSL0160",
            name: "Pszichológus etika és a pszichológusi tevékenység jogi vonatkozásai",
            recommendedSemester: 6,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 12,
            dependsOn: []
        },
        {
            id: "BPSL1190",
            name: "Pedagógiai és iskolapszichológia",
            recommendedSemester: 4,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: [{id: "BPSL1261", type: "strong"}]
        },
        {
            id: "BPSL4120",
            name: "Munkapszichológia",
            recommendedSemester: 5,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL1380",
            name: "Személyiséglélektan 3.",
            recommendedSemester: 5,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL4290",
            name: "Klinikai és egészségpszichológia",
            recommendedSemester: 6,
            credits: 4,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL4190",
            name: "Bevezetés a tanácsadás pszichológiájába",
            recommendedSemester: 6,
            credits: 4,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL4141",
            name: "Pályaszocializáció: a pszichológusi hivatásszemélyiség fejlesztése 1.",
            recommendedSemester: 1,
            credits: 4,
            evaluation: "é",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL4241",
            name: "Pályaszocializáció: a pszichológusi hivatásszemélyiség fejlesztése 2.",
            recommendedSemester: 2,
            credits: 4,
            evaluation: "é",
            category: "K",
            contactHours: 10,
            dependsOn: []
        },
        {
            id: "BPSL4341",
            name: "Pályaszocializáció: a pszichológusi hivatásszemélyiség fejlesztése 3.",
            recommendedSemester: 3,
            credits: 3,
            evaluation: "é",
            category: "K",
            contactHours: 10,
            dependsOn: [{id: "BPSL4241", type: "strong"}]
        },
        {
            id: "BPSL4441",
            name: "Pályaszocializáció: a pszichológusi hivatásszemélyiség fejlesztése 4.",
            recommendedSemester: 4,
            credits: 3,
            evaluation: "é",
            category: "K",
            contactHours: 10,
            dependsOn: [{id: "BPSL4341", type: "weak"}]
        },
        {
            id: "BPSL4541",
            name: "Pályaszocializáció: a pszichológusi hivatásszemélyiség fejlesztése 5.",
            recommendedSemester: 5,
            credits: 3,
            evaluation: "é",
            category: "K",
            contactHours: 10,
            dependsOn: [{id: "BPSL4141", type: "strong"}]
        },
        {
            id: "BPSL4641",
            name: "Pályaszocializáció: a pszichológusi hivatásszemélyiség fejlesztése 6.",
            recommendedSemester: 6,
            credits: 4,
            evaluation: "é",
            category: "K",
            contactHours: 10,
            dependsOn: [
                {id: "BPSL4341", type: "strong"},
                {id: "BPSL4441", type: "weak"},
                {id: "BPSL4541", type: "weak"}
            ]
        },
        {
            id: "BPSL4280",
            name: "Kérdőíves személyiségvizsgáló módszerek",
            recommendedSemester: 4,
            credits: 3,
            evaluation: "v",
            category: "K",
            contactHours: 10,
            dependsOn: [{id: "BPSL4150", type: "weak"}]
        },
        {
            id: "BPSL5998L",
            name: "Szakdolgozat",
            recommendedSemester: 4,
            credits: 4,
            evaluation: "é",
            category: "K",
            contactHours: 0,
            dependsOn: [{id: "BPSL4150", type: "weak"}]
        },

    ]
};
