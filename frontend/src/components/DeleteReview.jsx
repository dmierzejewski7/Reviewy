

function DeleteReview({review_id, reviews, setReviews}) {
    function removeReview() {
        console.log(reviews);
        const updatedReviews = reviews.filter(review =>
            review.review_id !== review_id
        )
        setReviews(updatedReviews)
    }

    async function handleDelete() {
        try {
            const url = `http://localhost:8000/api/reviews/${review_id}`
            const response = await fetch(url, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Deletion failed');
            }
            console.log('Deleted review', review_id);
            removeReview();
        } catch (error) {
            console.error(error);
        }

    }


    return (
        <>
            <button onClick={handleDelete} >X</button>
        </>
    )
}

export default DeleteReview
