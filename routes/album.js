var express = require("express");
var router = express.Router();

var mongoose = require("mongoose");
var AlbumModel = require("../models/AlbumModel.js");

//req och res här är request- respektive response-objekten
router.get("/", function (req, res, next) {
  //find är Mongoose funktion.
  AlbumModel.find().then(function (albumen) {
    //Om det inte uppstår fel så skicka albumen i jsonformat
    res.json(albumen);
  });
});

router.post("/", function (req, res, next) {
  //req.body är innehållet i requestobjektet, dvs en json med ett album
  AlbumModel.create(req.body).then(function (post) {
    res.json(post); //Här skickar vi tillbaka datan vi skickar in i databasen, om skrivningen gick bra
  });
});

router.delete("/:id", function (req, res, next) {
  AlbumModel.findByIdAndDelete(req.params.id, req.body).then(function (post) {
    res.json(post);
  });
});

module.exports = router;
