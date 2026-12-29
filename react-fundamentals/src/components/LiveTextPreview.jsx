
import { useState } from "react";

function LiveTextPreview() {
  const [text, setText] = useState("");

  function handleChange(event) {
    setText(event.target.value);
  }

  function clearText() {
    setText("");
  }

  return (
    <div className="preview-box">
      <h2>Live Text Preview</h2>

      <textarea
        value={text}
        onChange={handleChange}
        maxLength={100}
        placeholder="Type something here..."
      />

      <p>
        Characters: {text.length} / 100
      </p>

      <p>Remaining: {100 - text.length}</p>

      <button onClick={clearText}>
        Clear
      </button>

      <h3>Preview</h3>

      <div className="preview-area">
        {text ? text : "Nothing to preview yet. Start typing!"}
      </div>
    </div>
  );
}

export default LiveTextPreview;
