import { useState, useEffect } from "react";

export default function ManageFeedbacks() {
  const [feedbacks, setFeedbacks] =
    useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    setFeedbacks(data);
  }, []);

  const deleteFeedback = (id) => {
    const updated =
      feedbacks.filter(
        (feedback) => feedback.id !== id
      );

    setFeedbacks(updated);

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(updated)
    );
  };

  return (
    <div>
      <h1 className="dashboard-title">
        Student Feedbacks
      </h1>

      <div className="student-grid">
        {feedbacks.map((feedback) => (
          <div
            key={feedback.id}
            className="student-card"
          >
            <h3>
              {feedback.studentName}
            </h3>

            <p>
              Rating: ⭐ {feedback.rating}
            </p>

            <p>
              {feedback.feedback}
            </p>

            <button
              onClick={() =>
                deleteFeedback(
                  feedback.id
                )
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}