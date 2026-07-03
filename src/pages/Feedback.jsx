import { useState } from "react";

export default function Feedback() {

  const [rating, setRating] =
    useState("");

  const [feedback, setFeedback] =
    useState("");

  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const submitFeedback = () => {

    const feedbacks =
      JSON.parse(
        localStorage.getItem("feedbacks")
      ) || [];

    feedbacks.push({
      id: Date.now(),
      studentId: user.id,
      studentName: user.name,
      rating,
      feedback,
      date: new Date().toLocaleDateString()
    });

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(feedbacks)
    );

    alert("Feedback Submitted");

    setRating("");
    setFeedback("");
  };

  return (
    <div className="card">

      <h2>⭐ Feedback Form</h2>

      <input
        type="number"
        min="1"
        max="5"
        placeholder="Rating (1-5)"
        value={rating}
        onChange={(e) =>
          setRating(e.target.value)
        }
      />

      <textarea
        placeholder="Write Feedback..."
        value={feedback}
        onChange={(e) =>
          setFeedback(e.target.value)
        }
        style={{
          width: "100%",
          height: "120px",
          marginTop: "15px",
          padding: "15px",
          borderRadius: "12px",
          background: "#111827",
          color: "white",
          border: "none"
        }}
      />

      <button
        onClick={submitFeedback}
      >
        Submit Feedback
      </button>

    </div>
  );
}