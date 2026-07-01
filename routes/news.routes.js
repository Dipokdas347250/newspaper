const router=require("express").Router();

const controller=require("../controllers/news.controller");

router.post("/",controller.createNews);

router.get("/",controller.getNews);

router.get("/:id",controller.getSingleNews);

router.put("/:id",controller.updateNews);

router.delete("/:id",controller.deleteNews);

module.exports=router;