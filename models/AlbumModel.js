var mongoose = require("mongoose");

var AlbumSchema = new mongoose.Schema(
  {
    artist: String,
    namn: String,
    ar: String,
  },
  {
    collection: "album_collection",
  },
);

module.exports = mongoose.model("AlbumModel", AlbumSchema);
