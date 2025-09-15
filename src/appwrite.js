// Remove the TypeScript reference line; it's not needed in JS

import { Client, Databases, ID, Query } from 'appwrite';

// Environment variables
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;

// Appwrite setup
const client = new Client();
client
   .setEndpoint('https://cloud.appwrite.io/v1') // Your Appwrite Endpoint
   .setProject(PROJECT_ID);

const database = new Databases(client);


export const updateSearchCount = async (searchTerm, movie) => {
   try {
      const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
         Query.equal('searchTerm', searchTerm)
      ]);
      if (result.documents.length > 0) {
         const doc = result.documents[0];
         await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
            // Only update the fields you want to update
            count: doc.count + 1,
         });
      } else {
         await database.createDocument(
            DATABASE_ID,
            COLLECTION_ID,
            ID.unique(),
            {
               searchTerm,
               count: 1,
               movie_id: movie.id,
               posted_url: movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : '',
             
            }
         );

      }
   } catch (error) {
      console.error(error);
   }
};

export const getTrendingMovies = async () =>{
   try{
      const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, 
         [
            Query.limit(5),
            Query.orderDesc('count'),
         ])
         return result.documents;
   }catch(error){
      console.error(error);
   }
}
