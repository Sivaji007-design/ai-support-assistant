const express = require("express");
const db = require("../db");
const { getAIResponse } = require("../llm/aiService");

const router = express.Router();

router.post("/chat", async (req, res) => {

  const { sessionId, message } = req.body;

  if (!sessionId || !message) {
    return res.status(400).json({ error: "Missing fields" });
  }

  db.run(
    "INSERT OR IGNORE INTO sessions(id) VALUES(?)",
    [sessionId]
  );

  db.run(
    "INSERT INTO messages(session_id, role, content) VALUES(?,?,?)",
    [sessionId, "user", message]
  );

  db.all(
    `SELECT role, content FROM messages
     WHERE session_id = ?
     ORDER BY created_at DESC LIMIT 10`,
    [sessionId],
    async (err, rows) => {

      if (err) {
        console.log(err);
        return res.status(500).json({ error: "DB error" });
      }

      const history = rows
        .reverse()
        .map(r => `${r.role}: ${r.content}`)
        .join("\n");

      const aiReply = await getAIResponse(message, history);

      db.run(
        "INSERT INTO messages(session_id, role, content) VALUES(?,?,?)",
        [sessionId, "assistant", aiReply]
      );

      res.json({ reply: aiReply });

    }
  );
});

module.exports = router;