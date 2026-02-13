function openModal(type) {
    const modal = document.getElementById('modal');
    const body = document.getElementById('modalBody');

    if (type === 'ml') {
        body.innerHTML = `
        <h2>Osteoporosis Risk Prediction</h2>
        <p>Implemented Logistic Regression, Random Forest, Decision Tree and SVC.
        Performed EDA, preprocessing, GridSearchCV tuning and evaluation.</p>
        `;
    }

    if (type === 'blog') {
        body.innerHTML = `
        <h2>Blog Application</h2>
        <p>Built desktop CRUD application using Tkinter and file storage logic.</p>
        `;
    }

    if (type === 'ecom') {
        body.innerHTML = `
        <h2>E-Commerce Web App</h2>
        <p>Responsive product listing, cart functionality and dynamic price updates.</p>
        `;
    }

    modal.style.display = "block";
}

function closeModal() {
    document.getElementById('modal').style.display = "none";
}