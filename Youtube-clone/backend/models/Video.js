const db = require("../db");

class Video {
  static getAll(callback) {
    db.all("SELECT * FROM videos ORDER BY uploadedAt DESC", [], callback);
  }

  static getById(id, callback) {
    db.get("SELECT * FROM videos WHERE id = ?", [id], callback);
  }

  static create(title, filename, type, callback) {
    db.run(
      "INSERT INTO videos (title, filename, type) VALUES (?, ?, ?)",
      [title, filename, type],
      function (err) {
        callback(err, { id: this.lastID });
      }
    );
  }
}

module.exports = Video;
