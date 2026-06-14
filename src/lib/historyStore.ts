import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  type Firestore
} from "firebase/firestore";
import type { AnalysisReport } from "../../shared/analysis";
import type { CVPilotUser } from "../contexts/AuthContext";
import { firebaseDb } from "./firebase";

const storageKey = (uid: string) => `cvpilot:analyses:${uid}`;

export async function listAnalyses(user: CVPilotUser): Promise<AnalysisReport[]> {
  if (canUseFirestore(user, firebaseDb)) {
    const result = await getDocs(query(collection(firebaseDb, "users", user.uid, "analyses"), orderBy("createdAt", "desc")));
    return result.docs.map((item) => item.data() as AnalysisReport);
  }

  return readLocal(user.uid).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveAnalysis(user: CVPilotUser, report: AnalysisReport): Promise<void> {
  if (canUseFirestore(user, firebaseDb)) {
    await setDoc(doc(firebaseDb, "users", user.uid, "analyses", report.id), report);
    return;
  }

  const existing = readLocal(user.uid).filter((item) => item.id !== report.id);
  localStorage.setItem(storageKey(user.uid), JSON.stringify([report, ...existing].slice(0, 50)));
}

export async function getAnalysis(user: CVPilotUser, id: string): Promise<AnalysisReport | undefined> {
  if (canUseFirestore(user, firebaseDb)) {
    const result = await getDoc(doc(firebaseDb, "users", user.uid, "analyses", id));
    return result.exists() ? (result.data() as AnalysisReport) : undefined;
  }

  return readLocal(user.uid).find((item) => item.id === id);
}

function canUseFirestore(user: CVPilotUser, db?: Firestore): db is Firestore {
  return Boolean(db && !user.isDemo);
}

function readLocal(uid: string): AnalysisReport[] {
  try {
    return JSON.parse(localStorage.getItem(storageKey(uid)) || "[]") as AnalysisReport[];
  } catch {
    return [];
  }
}
