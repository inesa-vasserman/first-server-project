import express from "express";
import collectionController from "../controllers/collectionController.js";

const router = express.Router();

router.get("/", collectionController.getAllCollections);
router.get("/:id", collectionController.getCollectionById);
router.put("/:id", collectionController.updateCollection);
router.post("/", collectionController.createCollection);
router.delete("/:id", collectionController.deleteCollection);

export default router;