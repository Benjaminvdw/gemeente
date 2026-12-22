import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from './firebase'

export interface AppointmentInput {
  product: string
  slot: string
  name: string
  email: string
  code: string
}

export interface PublicReportInput {
  category: string
  kern: string
  location: string
  description: string
  code: string
}

export interface PublicReportRecord extends PublicReportInput {
  id: string
  status: string
  createdAt: Date | null
}

export async function createAppointment(
  input: AppointmentInput,
): Promise<string> {
  const docRef = await addDoc(collection(db, 'afspraken'), {
    product: input.product,
    slot: input.slot,
    name: input.name,
    email: input.email,
    code: input.code,
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

export async function createPublicReport(
  input: PublicReportInput,
): Promise<string> {
  const docRef = await addDoc(collection(db, 'meldingen'), {
    category: input.category,
    kern: input.kern,
    location: input.location,
    description: input.description,
    code: input.code,
    status: 'Ontvangen',
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

export function subscribeRecentPublicReports(
  onData: (reports: PublicReportRecord[]) => void,
  onError: (error: Error) => void,
  maxItems = 10,
): Unsubscribe {
  const reportsQuery = query(
    collection(db, 'meldingen'),
    orderBy('createdAt', 'desc'),
    limit(maxItems),
  )

  return onSnapshot(
    reportsQuery,
    (snapshot) => {
      const items: PublicReportRecord[] = snapshot.docs.map((doc) => {
        const data = doc.data() as {
          category: string
          kern: string
          location: string
          description: string
          code: string
          status: string
          createdAt?: Timestamp | null
        }
        return {
          id: doc.id,
          category: data.category,
          kern: data.kern,
          location: data.location,
          description: data.description,
          code: data.code,
          status: data.status,
          createdAt: data.createdAt ? data.createdAt.toDate() : null,
        }
      })
      onData(items)
    },
    (err) => onError(err),
  )
}

export async function submitPageFeedback(
  page: string,
  helpful: boolean,
): Promise<void> {
  await addDoc(collection(db, 'page_feedback'), {
    page,
    helpful,
    createdAt: serverTimestamp(),
  })
}
