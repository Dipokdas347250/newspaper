const router=require("express").Router();

const controller=require("../controllers/journalist.controller");

router.post("/",controller.createJournalist);

router.get("/",controller.getJournalists);

router.get("/:id",controller.getJournalist);

router.put("/:id",controller.updateJournalist);

router.delete("/:id",controller.deleteJournalist);

module.exports=router;