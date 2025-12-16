// Library state variables
let availableCopies = 0; // Starting with 0 available copies
let totalCopies = 3;
let waitingListCount = 5;
let userHasBorrowed = false;
let userIsOnWaitingList = false;
let reviewsCount = 0;
let selectedRating = 0;

// Sample waiting list data
const waitingListPeople = [
    { name: "Barr Fatma", joinDate: "2023-10-15", position: 1 },
    { name: "Ben Messsaoud Meriem", joinDate: "2023-10-18", position: 2 },
    { name: "Djemam Chaima", joinDate: "2023-10-20", position: 3 },
    { name: "Ben Zergua Djihane", joinDate: "2023-10-22", position: 4 },
    { name: "Messaoudi Zahra", joinDate: "2023-10-25", position: 5 }
];

// Utility to generate a unique id for each review
function generateId() {
    return 'r_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
}

// Update book status display
function updateStatus() {
    const statusBadge = document.getElementById('statusBadge');
    const waitingList = document.getElementById('waitingList');
    const userStatus = document.getElementById('userStatus');
    const userStatusText = document.getElementById('userStatusText');
    const actionBtn = document.getElementById('actionBtn');
    const actionBtnText = document.getElementById('actionBtnText');
    const waitingListText = document.getElementById('waitingListText');

    // Update status badge
    if (availableCopies > 0) {
        statusBadge.textContent = availableCopies + ' Available';
        statusBadge.className = 'status-badge status-available';
    } else {
        statusBadge.textContent = 'All Borrowed';
        statusBadge.className = 'status-badge status-borrowed';
    }

    // Show user's personal status
    if (userHasBorrowed) {
        userStatus.style.display = 'flex';
        userStatusText.textContent = 'You have borrowed this book';
        actionBtn.className = 'action-btn return-btn';
        actionBtnText.textContent = 'Return Book';
        actionBtn.querySelector('span:first-child').textContent = '↩️';
        waitingList.style.display = 'none';
    } else if (userIsOnWaitingList) {
        userStatus.style.display = 'flex';
        userStatusText.textContent = 'You are on the waiting list';
        actionBtn.className = 'action-btn leave-btn';
        actionBtnText.textContent = 'Leave Waiting List';
        actionBtn.querySelector('span:first-child').textContent = '❌';
        waitingList.style.display = 'flex';
        waitingListText.textContent = waitingListCount + ' readers on waiting list';
    } else {
        userStatus.style.display = 'none';
        actionBtn.className = 'action-btn';
        actionBtn.querySelector('span:first-child').textContent = '📚';
        
        if (availableCopies > 0) {
            actionBtnText.textContent = 'Borrow Book';
            waitingList.style.display = 'none';
        } else {
            actionBtnText.textContent = 'Join Waiting List';
            waitingList.style.display = 'flex';
            waitingListText.textContent = waitingListCount + ' readers on waiting list';
        }
    }
}

// Handle borrow, return, join, or leave action
function handleAction() {
    if (userHasBorrowed) {
        // Return the book
        availableCopies++;
        userHasBorrowed = false;
        alert('Book returned successfully! Thank you.');
    } else if (userIsOnWaitingList) {
        // Leave waiting list
        waitingListCount--;
        userIsOnWaitingList = false;
        alert('You have been removed from the waiting list.');
    } else if (availableCopies > 0) {
        // Borrow the book
        availableCopies--;
        userHasBorrowed = true;
        alert('Book borrowed successfully! You have 14 days to return it.');
    } else {
        // Join waiting list
        waitingListCount++;
        userIsOnWaitingList = true;
        alert('You have been added to the waiting list. We will notify you when the book becomes available.');
    }
    updateStatus();
}

// Toggle favorite button
function toggleFavorite() {
    const btn = document.querySelector('.favorite-btn');
    if (btn.textContent === '🤍') {
        btn.textContent = '❤️';
    } else {
        btn.textContent = '🤍';
    }
}

// Handle star rating selection with toggle functionality
function selectRating(rating) {
    // If clicking the same rating again, clear it (toggle off)
    if (selectedRating === rating) {
        selectedRating = 0;
    } else {
        selectedRating = rating;
    }
    
    const stars = document.querySelectorAll('#userRating .star');
    
    stars.forEach((star, index) => {
        if (index < selectedRating) {
            star.textContent = '★';
            star.classList.add('active');
        } else {
            star.textContent = '☆';
            star.classList.remove('active');
        }
    });
}

// Convert rating number to star string
function getRatingStars(rating) {
    if (rating === 0) return '<span class="no-rating">No rating</span>';
    
    let stars = '';
    for (let i = 0; i < rating; i++) {
        stars += '⭐';
    }
    return stars;
}

// Post a new review (rating only, comment only, or both)
function postReview() {
    const reviewInput = document.getElementById('reviewInput');
    const reviewText = reviewInput.value.trim();
    
    // Allow posting with just rating, just comment, or both
    if (selectedRating === 0 && reviewText === '') {
        alert('Please add a rating, write a comment, or both before posting.');
        return;
    }

    const reviewsList = document.getElementById('reviewsList');
    const currentDate = new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });

    // Remove "no reviews" message if it exists
    const noReviews = reviewsList.querySelector('.no-reviews');
    if (noReviews) {
        noReviews.remove();
    }

    const reviewId = generateId();
    const newReview = document.createElement('div');
    newReview.className = 'review-item';
    newReview.setAttribute('data-id', reviewId);
    
    // Show rating stars if rated, otherwise show "No rating"
    const starsText = getRatingStars(selectedRating);
    
    // Show comment text or placeholder
    const commentText = reviewText || '<span class="no-rating">No comment</span>';

    newReview.innerHTML = `
        <div class="review-header">
            <div class="reviewer-avatar">YOU</div>
            <div class="reviewer-info">
                <div class="reviewer-name">You</div>
                <div class="review-meta">
                    <span class="review-date">${currentDate}</span>
                    <span class="stars">${starsText}</span>
                </div>
            </div>
        </div>
        <p class="review-text">${escapeHtml(reviewText) || '<span class="no-rating">No comment</span>'}</p>
        <div class="review-actions">
            <button class="edit-review-btn">Edit</button>
            <button class="delete-review-btn">Delete</button>
        </div>
    `;

    reviewsList.insertBefore(newReview, reviewsList.firstChild);
    
    // Reset form
    reviewInput.value = '';
    selectedRating = 0;
    const stars = document.querySelectorAll('#userRating .star');
    stars.forEach(star => {
        star.textContent = '☆';
        star.classList.remove('active');
    });
    
    reviewsCount++;
    document.getElementById('reviewCount').textContent = '(' + reviewsCount + ')';
    
    alert('Review posted successfully!');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>\"']/g, m => map[m]);
}

// Delete a review
function deleteReview(reviewElem) {
    if (confirm('Are you sure you want to delete this review?')) {
        reviewElem.remove();
        reviewsCount--;
        document.getElementById('reviewCount').textContent = '(' + reviewsCount + ')';
        
        // Show "no reviews" message if all reviews are deleted
        const reviewsList = document.getElementById('reviewsList');
        if (reviewsList.children.length === 0) {
            const noReviews = document.createElement('div');
            noReviews.className = 'no-reviews';
            noReviews.innerHTML = '<p>No reviews yet. Be the first to share your thoughts!</p>';
            reviewsList.appendChild(noReviews);
        }
    }
}

// Edit a review (both rating and comment)
function editReview(reviewElem) {
    const textElem = reviewElem.querySelector('.review-text');
    const starsElem = reviewElem.querySelector('.stars');
    const currentText = textElem.textContent === 'No comment' ? '' : textElem.textContent;
    
    // Get current rating from the stars
    const currentRating = (starsElem.textContent.match(/⭐/g) || []).length;
    
    const actionsDiv = reviewElem.querySelector('.review-actions');
    
    // Create textarea for editing comment
    const textarea = document.createElement('textarea');
    textarea.value = currentText;
    textarea.className = 'edit-textarea';
    textarea.placeholder = 'Enter your review comment... (optional)';
    
    // Create star rating for editing
    const editRatingDiv = document.createElement('div');
    editRatingDiv.className = 'rating-input';
    editRatingDiv.innerHTML = `
        <label>Edit Rating:</label>
        <div class="star-rating edit-rating">
            <span class="star edit-star" data-rating="1">${currentRating >= 1 ? '★' : '☆'}</span>
            <span class="star edit-star" data-rating="2">${currentRating >= 2 ? '★' : '☆'}</span>
            <span class="star edit-star" data-rating="3">${currentRating >= 3 ? '★' : '☆'}</span>
            <span class="star edit-star" data-rating="4">${currentRating >= 4 ? '★' : '☆'}</span>
            <span class="star edit-star" data-rating="5">${currentRating >= 5 ? '★' : '☆'}</span>
        </div>
    `;
    
    // Hide the original elements
    textElem.style.display = 'none';
    starsElem.style.display = 'none';
    actionsDiv.style.display = 'none';
    
    // Insert editing elements
    starsElem.parentNode.insertBefore(editRatingDiv, starsElem.nextSibling);
    textElem.parentNode.insertBefore(textarea, textElem.nextSibling);
    
    // Create edit action buttons
    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.className = 'save-edit-btn';
    
    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.className = 'cancel-edit-btn';
    
    const editActions = document.createElement('div');
    editActions.className = 'edit-actions';
    editActions.appendChild(saveBtn);
    editActions.appendChild(cancelBtn);
    
    // Insert edit actions
    textarea.parentNode.insertBefore(editActions, textarea.nextSibling);
    
    let editRating = currentRating;
    
    // Add event listeners to edit stars
    const editStars = editRatingDiv.querySelectorAll('.edit-star');
    editStars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            // Toggle rating - if clicking same rating, clear it
            if (editRating === rating) {
                editRating = 0;
            } else {
                editRating = rating;
            }
            
            editStars.forEach((s, index) => {
                s.textContent = index < editRating ? '★' : '☆';
                s.classList.toggle('active', index < editRating);
            });
        });
    });
    
    // Save button event
    saveBtn.addEventListener('click', () => {
        // Update rating
        starsElem.innerHTML = getRatingStars(editRating);
        
        // Update comment
        const newText = textarea.value.trim();
        textElem.innerHTML = newText ? escapeHtml(newText) : '<span class="no-rating">No comment</span>';
        
        cleanupEdit();
    });
    
    // Cancel button event
    cancelBtn.addEventListener('click', () => {
        cleanupEdit();
    });
    
    function cleanupEdit() {
        editRatingDiv.remove();
        textarea.remove();
        editActions.remove();
        textElem.style.display = 'block';
        starsElem.style.display = 'inline';
        actionsDiv.style.display = 'flex';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateStatus();
    
    // Add event listeners
    document.querySelector('.favorite-btn').addEventListener('click', toggleFavorite);
    document.getElementById('actionBtn').addEventListener('click', handleAction);
    document.getElementById('postReviewBtn').addEventListener('click', postReview);
    
    // Add event listeners to stars
    const stars = document.querySelectorAll('#userRating .star');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectRating(parseInt(this.getAttribute('data-rating')));
        });
    });
    
    // Event delegation for review actions
    document.getElementById('reviewsList').addEventListener('click', e => {
        const reviewElem = e.target.closest('.review-item');
        if (!reviewElem) return;
        
        if (e.target.classList.contains('delete-review-btn')) {
            deleteReview(reviewElem);
        } else if (e.target.classList.contains('edit-review-btn')) {
            editReview(reviewElem);
        }
    });
});