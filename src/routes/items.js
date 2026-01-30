const express = require("express");
const Item = require("../models/Item");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(item);
  } catch (err) {
    err.status = 400;
    err.message = "Invalid ID";
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, description, quantity } = req.body;
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }
    const item = await Item.create({ name, description, quantity });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { name, description, quantity } = req.body;
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { name, description, quantity },
      { new: true, runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(item);
  } catch (err) {
    err.status = 400;
    err.message = "Invalid ID";
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const { name, description, quantity } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (quantity !== undefined) updates.quantity = quantity;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No valid fields to update" });
    }

    const item = await Item.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(item);
  } catch (err) {
    err.status = 400;
    err.message = "Invalid ID";
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    err.status = 400;
    err.message = "Invalid ID";
    next(err);
  }
});

module.exports = router;
