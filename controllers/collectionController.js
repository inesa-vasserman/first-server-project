import collectionModel from "../models/collectionModel.js";
import { controllerWrapper } from "../utils/controllerWrapper.js";

const collectionController = {
  getAllCollections: controllerWrapper(async (req, res) => {
    const collections = await collectionModel.getAllCollections();
    res.json(collections);
  }),

  getCollectionById: controllerWrapper(async (req, res) => {
    const collection = await collectionModel.getCollectionById(req.params.id);

    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    res.json(collection);
  }),

  updateCollection: controllerWrapper(async (req, res) => {
    const updated = await collectionModel.updateCollection(req.params.id, req.body);

    if (!updated) {
      return res.status(404).json({ message: "Collection not found" });
    }

    res.json(updated);
  }),

  createCollection: controllerWrapper(async (req, res) => {
    const newCollection = {
      id: Date.now().toString(),
      ...req.body
    };

    const created = await collectionModel.createCollection(newCollection);

    res.status(201).json(created);
  }),

  deleteCollection: controllerWrapper(async (req, res) => {
    const deleted = await collectionModel.deleteCollection(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Collection not found" });
    }

    res.json({ message: "Collection deleted successfully" });
  })
};

export default collectionController;
