const express = require("express");
const router = express.Router();
const infoRouter = require("./infoSchema");

router.post("/", async (req, res) => {
  var data = new infoRouter({
    category: req.body.category,
    product: req.body.product,
    stock: req.body.stock,
    price: req.body.price,
  });
  await data.save();
  res.json(data);
});

router.get("/", async (req, res) => {
  var findData = await infoRouter.find();
  res.json(findData);
});



router.put("/update/:id", async (req, res) => {
  try {
    const update = await infoRouter.findByIdAndUpdate(
      req.params.id,
      {
        category: req.body.category,
        product: req.body.product,
        stock: req.body.stock,
        price: req.body.price,
      },
      { new: true }
    );
    res.json(update);
  } catch (err) {
    res.status(500).json({ error: "Update failed", details: err });
  }
});


router.delete("/del/:id", async (req, res) => {
  try {
    await infoRouter.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete", details: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const record = await infoRouter.findById(req.params.id);
    res.json(record);
  } catch (error) {
    res.status(404).json({ message: "Record not found" });
  }
});

// Example in Express backend (server.js or routes file)

module.exports = router;
