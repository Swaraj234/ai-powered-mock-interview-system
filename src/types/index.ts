import { FieldValue, Timestamp } from "firebase/firestore"

/* ---------------- USER ---------------- */

export interface User {
  id: string
  name: string
  email: string
  imageUrl: string

  createdAt: Timestamp | FieldValue
  updateAt: Timestamp | FieldValue
}

/* ---------------- INTERVIEW ---------------- */

export interface Interview {
  id: string

  position: string
  description: string
  experience: number

  userId: string
  techStack: string

  questions: {
    question: string
    answer: string
  }[]

  createdAt: Timestamp
  updateAt: Timestamp
}

/* ---------------- USER ANSWER ---------------- */

export interface UserAnswer {
  id: string

  mockIdRef: string

  question: string
  correct_ans: string
  user_ans: string

  rating: number

  /* AI technical feedback */
  technical_feedback?: string

  /* facial emotion detection */
  emotion?: string

  /* AI behavioral analytics */
  confidence_score?: number
  eye_contact?: string
  attention_level?: string
  speech_speed?: string

  /* AI recommendation */
  recommendation?: string

  userId: string

  createdAt: Timestamp | FieldValue
  updateAt?: Timestamp | FieldValue
}