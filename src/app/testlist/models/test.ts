export interface Test {
    id: number
    question: string
    answers: Answer[]
}

export interface Answer {
    id: number
    answer: string
    isCorrect: boolean
}