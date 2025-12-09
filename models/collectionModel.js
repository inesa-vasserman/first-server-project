import { readDatabase, writeDatabase } from "../utils/fileUtils.js";

const collectionModel = {
  async getAllCollections() {
    const db = await readDatabase();
    return db.collections;
  },

  async getCollectionById(id) {
    const db = await readDatabase();
    return db.collections.find(col => col.id === id);
  },

  async updateCollection(id, updatedFields) {
    const db = await readDatabase();
    const index = db.collections.findIndex(col => col.id === id);

    if (index === -1) return null;

    db.collections[index] = {
      ...db.collections[index],
      ...updatedFields
    };

    await writeDatabase(db);
    return db.collections[index];
  },

  async createCollection(newCollection) {
    const db = await readDatabase();
    db.collections.push(newCollection);
    await writeDatabase(db);
    return newCollection;
  },

  async deleteCollection(id) {
    const db = await readDatabase();
    const index = db.collections.findIndex(col => col.id === id);

    if (index === -1) return null;

    db.collections.splice(index, 1);

    await writeDatabase(db);
    return true;
  }
};

export default collectionModel;
