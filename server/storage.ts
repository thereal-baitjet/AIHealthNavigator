// Storage interface - currently no database operations needed
// App is completely anonymous to avoid creating PHI under HIPAA
export interface IStorage {
  // No user or analysis storage - all operations are anonymous
}

export class DatabaseStorage implements IStorage {
  // No storage methods needed - app operates without persisting user data
}

export const storage = new DatabaseStorage();
