import { useState, useEffect } from "react";

function ProductReviews({ productId, onReviewsChange }) {
    const storageKey = `shopzone-reviews-${productId}`;

    const [name, setName] = useState("");
    const [rating, setRating] = useState(5);
    const [review, setReview] = useState("");

    const [reviews, setReviews] = useState(() => {
        const savedReviews = localStorage.getItem(storageKey);
        return savedReviews ? JSON.parse(savedReviews) : [];
    });

    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(reviews));
    }, [reviews, storageKey]);

    // Average Rating
    const averageRating =
        reviews.length > 0
            ? (
                reviews.reduce((total, item) => total + item.rating, 0) /
                reviews.length
            ).toFixed(1)
            : 0;

    function submitReview(e) {
        e.preventDefault();

        if (!name.trim() || !review.trim()) {
            alert("Please enter your name and review");
            return;
        }

        const newReview = {
            id: Date.now(),
            name: name.trim(),
            rating,
            text: review.trim(),
            date: new Date().toLocaleDateString("en-IN")
        };

        const updatedReviews = [newReview, ...reviews];

        setReviews(updatedReviews);
        localStorage.setItem(storageKey, JSON.stringify(updatedReviews));

        if (onReviewsChange) onReviewsChange();

        setName("");
        setReview("");
        setRating(5);
    }

    function deleteReview(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (confirmDelete) {
            const updatedReviews = reviews.filter((item) => item.id !== id);

            setReviews(updatedReviews);
            localStorage.setItem(storageKey, JSON.stringify(updatedReviews));

            if (onReviewsChange) onReviewsChange();
        }
    }

    return (
        <section className="reviews-section">
            <h2>
                Customer Reviews ⭐
                {reviews.length > 0 && (
                    <span>
                        {" "}
                        {averageRating}/5 ({reviews.length} Reviews)
                    </span>
                )}
            </h2>

            <form onSubmit={submitReview}>
                <h3>Give Your Rating</h3>

                <input
                    type="text"
                    placeholder="Enter your name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            className={star <= rating ? "star active" : "star"}
                            onClick={() => setRating(star)}
                        >
                            ★
                        </button>
                    ))}
                </div>

                <textarea
                    placeholder="Write your review..."
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                />

                <button type="submit" className="review-submit">
                    Submit Review
                </button>
            </form>

            <div className="reviews-list">
                {reviews.length === 0 ? (
                    <p>No reviews yet. Be the first to review!</p>
                ) : (
                    reviews.map((item) => (
                        <div className="review-card" key={item.id}>
                            <h3>{item.name || "Customer"}</h3>

                            <div className="review-stars">
                                {"★".repeat(item.rating)}
                                {"☆".repeat(5 - item.rating)}
                            </div>

                            <p>{item.text}</p>

                            <small>
                                {item.date || "Previously submitted"}
                            </small>

                            <button
                                className="delete-review-btn"
                                onClick={() => deleteReview(item.id)}
                            >
                                🗑️ Delete Review
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}

export default ProductReviews;