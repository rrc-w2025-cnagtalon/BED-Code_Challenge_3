import { db } from "../../../config/firebaseConfig";

export const createDocument = async (collectionName: string, data: any): Promise<string> => {
    try {
        const docRef = await db.collection(collectionName).add(data);

        return docRef.id;
    } catch (error: unknown) {
        throw new Error(`Failed to create document in ${collectionName}`);
    }
};