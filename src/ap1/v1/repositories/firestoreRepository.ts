import { db } from "../../../config/firebaseConfig";
import { DocumentReference } from "firebase-admin/firestore";

export const createDocument = async <T>(
    collectionName: string,
    data: Partial<T>
): Promise<string> => {
    try {
        const docRef = await db.collection(collectionName).add(data);
        return docRef.id;
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to create document in ${collectionName}: ${errorMessage}`
        );
    }
};