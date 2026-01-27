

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
            <button className="w-10 h-10 bg-red-200 border border-gray-300 border-t-2 rounded-xl bg-gray-700 font-semibold m-1 text-xs flex items-center justify-center" onClick={handleDelete} >X</button>
        </>
    )
}

export default DeleteReview
