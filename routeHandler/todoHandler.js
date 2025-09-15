import express from "express";
const router = express.Router();

router.get("/", async (req, res) => {
  res.send("Hello get");
});
router.get("/:id", async (req, res) => {
  res.send("Hello get");
});
router.post("/", async (req, res) => {
  res.send("Hello get");
});
router.post("/all", async (req, res) => {
  res.send("Hello get");
});
router.put("/:id", async (req, res) => {
  res.send("Hello get");
});
router.delete("/:id", async (req, res) => {
  res.send("Hello get");
});
export default router;
