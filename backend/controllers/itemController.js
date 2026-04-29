import Item from "../models/Item.js";
import { useInMemoryDb } from "../utils/dbMode.js";
import * as itemStore from "../data/itemStore.js";

export const getItems = async (req, res) => {
  try {
    const items = useInMemoryDb
      ? await itemStore.getItems()
      : await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch items" });
  }
};

export const getItemById = async (req, res) => {
  try {
    const item = useInMemoryDb
      ? await itemStore.getItemById(req.params.id)
      : await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch item" });
  }
};

export const createItem = async (req, res) => {
  try {
    if (useInMemoryDb) {
      const item = new Item(req.body);
      item.validateSync();
      const newItem = await itemStore.createItem(req.body);
      return res.status(201).json(newItem);
    }

    const newItem = await Item.create(req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({
      message: "Failed to create item",
      error: error.message,
    });
  }
};

export const updateItem = async (req, res) => {
  try {
    if (useInMemoryDb) {
      const existingItem = await itemStore.getItemById(req.params.id);
      if (!existingItem) {
        return res.status(404).json({ message: "Item not found" });
      }
      const item = new Item({ ...existingItem, ...req.body });
      item.validateSync();
      const updatedItem = await itemStore.updateItem(req.params.id, req.body);
      return res.status(200).json(updatedItem);
    }

    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update item",
      error: error.message,
    });
  }
};

export const deleteItem = async (req, res) => {
  try {
    if (useInMemoryDb) {
      const deletedItem = await itemStore.deleteItem(req.params.id);

      if (!deletedItem) {
        return res.status(404).json({ message: "Item not found" });
      }

      return res.status(200).json({ message: "Item deleted successfully" });
    }

    const deletedItem = await Item.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete item" });
  }
};