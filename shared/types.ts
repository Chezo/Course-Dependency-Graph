export type EvaluationType = "é" | "aí" | "maí" | "v";
// évközi jegy, aláírás, minősített aláírás, vizsga

export type CourseCategory = "K" | "KV" | "SZV";


export type PrerequisiteType = "strong" | "weak";

export type status = "done" | "not done"

export interface CourseDependency {
    id: string;
    type: PrerequisiteType;
}

export interface CurriculumData {
    code: string;
    name: string;
    schedule: Schedule;
    validFrom: string;
    allCredit: number;
    compulsoryElectiveCredit: number;
    ElectiveCredit: number;
    major: Major;
    curriculum?: string
}

export interface InstitutionalData {
    name: string;
    abbreviation: string;
}

export type Schedule = "Levelező" | "Esti" | "Nappali";

export type Major = "BSC" | "MSC" | "PHD";

export interface CourseNode {
    id: string;
    name: string;
    credits: number;
    evaluation: EvaluationType;
    category: CourseCategory;
    status?: status;
    recommendedSemester: number;
    contactHours: number;
    dependsOn: CourseDependency[];
}

export interface SocialMedia {
    name: string
    url: string
    image: string
}


export type CurriculumEntry = {
    curriculumData: CurriculumData;
    courses: CourseNode[];
};

export type InstitutionCourses = {
    institution: InstitutionalData;
    curricula: CurriculumEntry[];
};
