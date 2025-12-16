 const STORAGE_KEYS = { users: 'luminaria_users', staff: 'luminaria_staff', books: 'luminaria_books' };

        const defaultUsers = [];

        const defaultStaff = [];

        const defaultBooks = [];

        function loadData(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
            } catch (e) {
                console.error('Failed to parse localStorage for', key, e);
                return JSON.parse(JSON.stringify(fallback));
            }
        }

        let usersData = loadData(STORAGE_KEYS.users, defaultUsers);
        let staffData = loadData(STORAGE_KEYS.staff, defaultStaff);
        let booksData = loadData(STORAGE_KEYS.books, defaultBooks);

        function saveAll() {
            localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(usersData));
            localStorage.setItem(STORAGE_KEYS.staff, JSON.stringify(staffData));
            localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(booksData));
        }

        function clearStorage() {
            if (!confirm('This will reset data to defaults. Continue?')) return;
            localStorage.removeItem(STORAGE_KEYS.users);
            localStorage.removeItem(STORAGE_KEYS.staff);
            localStorage.removeItem(STORAGE_KEYS.books);
            // reload defaults in memory and UI
            usersData = JSON.parse(JSON.stringify(defaultUsers));
            staffData = JSON.parse(JSON.stringify(defaultStaff));
            booksData = JSON.parse(JSON.stringify(defaultBooks));
            renderUsers(); renderStaff(); renderBooks();
            alert('Data reset to defaults.');
        }

        function getNextId(list) {
            if (!Array.isArray(list) || list.length === 0) return Date.now();
            const max = Math.max(...list.map(i => Number(i.id) || 0));
            return Math.max(Date.now(), max + 1);
        }

        
        function switchTab(tab, ev) {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            if (ev && ev.target) ev.target.classList.add('active');
            document.getElementById(tab).classList.add('active');
        }

        function renderUsers(filteredData = usersData) {
            const container = document.getElementById('usersList');
            if (!filteredData || filteredData.length === 0) {
                container.innerHTML = '<div class="no-results">No users found</div>';
                return;
            }
            container.innerHTML = filteredData.map(user => `
            <div class="list-item">
                <div class="item-main">
                    <div class="item-header">
                        <div class="item-name">${escapeHtml(user.name)}</div>
                        <span class="status-badge status-${user.status.toLowerCase()}">${escapeHtml(user.status)}</span>
                    </div>
                    <div class="item-details">
                        <div class="detail-row"><span class="detail-icon">✉️</span><span>${escapeHtml(user.email)}</span></div>
                        <div class="detail-row"><span class="detail-icon">📞</span><span>${escapeHtml(user.phone)}</span></div>
                        <div class="detail-row"><span class="detail-icon">📅</span><span>Member since: ${escapeHtml(user.memberSince)}</span></div>
                        <div class="books-borrowed">Books borrowed: ${Number(user.booksBorrowed)}</div>
                    </div>
                </div>
                <div class="item-actions">
                    <button class="btn-update" onclick="updateUser(${user.id})">✏️ Update</button>
                    <button class="btn-delete" onclick="deleteUser(${user.id})">🗑️ Delete</button>
                </div>
            </div>
        `).join('');
        }

        function renderStaff(filteredData = staffData) {
            const container = document.getElementById('staffList');
            if (!filteredData || filteredData.length === 0) {
                container.innerHTML = '<div class="no-results">No staff found</div>';
                return;
            }
            container.innerHTML = filteredData.map(staff => `
            <div class="list-item">
                <div class="item-main">
                    <div class="item-header">
                        <div class="item-name">${escapeHtml(staff.name)}</div>
                        <span class="status-badge status-active">Active</span>
                    </div>
                    <div class="item-details">
                        <div class="detail-row"><span class="detail-icon">✉️</span><span>${escapeHtml(staff.email)}</span></div>
                        <div class="detail-row"><span class="detail-icon">📞</span><span>${escapeHtml(staff.phone)}</span></div>
                        <div class="detail-row"><span class="detail-icon">💼</span><span>${escapeHtml(staff.position)} - ${escapeHtml(staff.department)}</span></div>
                    </div>
                </div>
                <div class="item-actions">
                    <button class="btn-update" onclick="updateStaff(${staff.id})">✏️ Update</button>
                    <button class="btn-delete" onclick="deleteStaff(${staff.id})">🗑️ Delete</button>
                </div>
            </div>
        `).join('');
        }

        function renderBooks(filteredData = booksData) {
            const container = document.getElementById('booksList');
            if (!filteredData || filteredData.length === 0) {
                container.innerHTML = '<div class="no-results">No books found</div>';
                return;
            }
            container.innerHTML = filteredData.map(book => `
            <div class="list-item">
                <div class="book-item">
                    <img src="${escapeAttr(book.cover)}" alt="${escapeAttr(book.title)}" class="book-cover">
                    <div class="book-info">
                        <div class="book-header"><div class="book-title">${escapeHtml(book.title)}</div>
                            <div class="book-meta"><span class="book-category">${escapeHtml(book.category)}</span>
                            <span class="book-year">(${escapeHtml(book.year)})</span></div>
                        </div>
                        <div class="book-details">
                            <div class="book-detail-row"><span class="book-detail-icon">👤</span><span>Author: ${escapeHtml(book.author)}</span></div>
                            <div class="book-detail-row"><span class="book-detail-icon">📖</span><span>ISBN: ${escapeHtml(book.isbn)}</span></div>
                            <div class="book-quantity-row"><span class="book-detail-icon">#</span><span>Quantity available: <span class="quantity-number">${Number(book.quantity)}</span></span></div>
                        </div>
                    </div>
                </div>
                <div class="item-actions">
                    <button class="btn-update" onclick="updateBook(${book.id})">✏️ Update</button>
                    <button class="btn-delete" onclick="deleteBook(${book.id})">🗑️ Delete</button>
                </div>
            </div>
        `).join('');
        }

        function escapeHtml(s) { if (s === null || s === undefined) return ''; return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
        function escapeAttr(s) { return escapeHtml(s).replace(/\"/g, '&quot;'); }

        
        function searchItems(type) {
            if (type === 'users') {
                const searchInput = document.getElementById('userSearch').value.toLowerCase();
                const filtered = usersData.filter(user =>
                    (user.name || '').toLowerCase().includes(searchInput) ||
                    (user.email || '').toLowerCase().includes(searchInput) ||
                    (user.phone || '').toLowerCase().includes(searchInput)
                );
                renderUsers(filtered);
            } else if (type === 'staff') {
                const searchInput = document.getElementById('staffSearch').value.toLowerCase();
                const filtered = staffData.filter(staff =>
                    (staff.name || '').toLowerCase().includes(searchInput) ||
                    (staff.email || '').toLowerCase().includes(searchInput) ||
                    (staff.position || '').toLowerCase().includes(searchInput)
                );
                renderStaff(filtered);
            } else if (type === 'books') {
                const searchInput = document.getElementById('bookSearch').value.toLowerCase();
                const filtered = booksData.filter(book =>
                    (book.title || '').toLowerCase().includes(searchInput) ||
                    (book.author || '').toLowerCase().includes(searchInput) ||
                    (book.isbn || '').toLowerCase().includes(searchInput)
                );
                renderBooks(filtered);
            }
        }

        
        function updateUser(id) {
            const user = usersData.find(u => u.id === id);
            if (!user) return alert('User not found');
            document.getElementById('modalTitle').textContent = 'Update User Information';
            document.getElementById('modalForm').innerHTML = `
            <form onsubmit="saveUser(event, ${id})">
                <div class="form-group"><label>Name *</label><input type="text" value="${escapeAttr(user.name)}" id="userName" required></div>
                <div class="form-group">
    <label>Email *</label>
    <input type="email" value="${escapeAttr(user.email)}" id="userEmail" required>
    <span id="userEmailError" style="color:red; font-size:13px; display:none;">Email must end with ensia.edu.dz</span>
</div>
                <div class="form-group"><label>Phone *</label><input type="tel" value="${escapeAttr(user.phone)}" id="userPhone" required></div>
                <div class="form-group"><label>Member Since</label><input type="date" value="${escapeAttr(user.memberSince)}" id="userMemberSince" required></div>
                <div class="form-group"><label>Books Borrowed</label><input type="number" value="${Number(user.booksBorrowed)}" id="userBooksBorrowed" min="0" required></div>
                <div class="form-group"><label>Status</label><select id="userStatus" required>
                    <option value="Active" ${user.status === 'Active' ? 'selected' : ''}>Active</option>
                    <option value="Suspended" ${user.status === 'Suspended' ? 'selected' : ''}>Suspended</option>
                </select></div>
                <div class="modal-actions"><button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button><button type="submit" class="btn-save">Save Changes</button></div>
            </form>
        `;
            document.getElementById('updateModal').classList.add('active');
        }

        function addNewUser() {
            document.getElementById('modalTitle').textContent = 'Add New Student';
            document.getElementById('modalForm').innerHTML = `
            <form onsubmit="saveNewUser(event)">
                <div class="form-group"><label>Name *</label><input type="text" id="newUserName" required></div>
                <div class="form-group">
    <label>Email *</label>
    <input type="email" id="newUserEmail" required>
    <span id="newUserEmailError" style="color:red; font-size:13px; display:none;">Email must end with ensia.edu.dz</span>
</div>

                <div class="form-group"><label>Phone *</label><input type="tel" id="newUserPhone" required></div>
                <div class="form-group"><label>Member Since</label><input type="date" id="newUserMemberSince" value="${new Date().toISOString().split('T')[0]}" required></div>
                <div class="form-group"><label>Books Borrowed</label><input type="number" id="newUserBooksBorrowed" value="0" min="0" required></div>
                <div class="form-group"><label>Status</label><select id="newUserStatus" required><option value="Active">Active</option><option value="Suspended">Suspended</option></select></div>
                <div class="modal-actions"><button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button><button type="submit" class="btn-save">Add Student</button></div>
            </form>
        `;
            document.getElementById('updateModal').classList.add('active');
        }

        function saveNewUser(event) {
            event.preventDefault();
            const emailInput = document.getElementById('newUserEmail');
const emailError = document.getElementById('newUserEmailError');
if (!emailInput.value.endsWith('ensia.edu.dz')) {
    emailError.style.display = 'block';
    return; // ما يكملش الحفظ
} else {
    emailError.style.display = 'none';
}

            const newUser = {
                id: getNextId(usersData),
                name: document.getElementById('newUserName').value.trim(),
                email: document.getElementById('newUserEmail').value.trim(),
                phone: document.getElementById('newUserPhone').value.trim(),
                memberSince: document.getElementById('newUserMemberSince').value,
                booksBorrowed: parseInt(document.getElementById('newUserBooksBorrowed').value) || 0,
                status: document.getElementById('newUserStatus').value
            };
            usersData.push(newUser);
            saveAll(); renderUsers(); closeModal();
        }

        function saveUser(event, id) {

          event.preventDefault();
          const emailInput = document.getElementById('userEmail');
const emailError = document.getElementById('userEmailError');
if (!emailInput.value.endsWith('ensia.edu.dz')) {
    emailError.style.display = 'block';
    return; // ما يكملش الحفظ
} else {
    emailError.style.display = 'none';
}


            
            const user = usersData.find(u => u.id === id);
            if (!user) return alert('User not found');
            user.name = document.getElementById('userName').value.trim();
            user.email = document.getElementById('userEmail').value.trim();
            user.phone = document.getElementById('userPhone').value.trim();
            user.memberSince = document.getElementById('userMemberSince').value;
            user.booksBorrowed = parseInt(document.getElementById('userBooksBorrowed').value) || 0;
            user.status = document.getElementById('userStatus').value;
            saveAll(); renderUsers(); closeModal();
        }

        function deleteUser(id) {
            if (!confirm('Are you sure you want to delete this user?')) return;
            usersData = usersData.filter(u => u.id !== id);
            saveAll(); renderUsers();
        }

       
        function updateStaff(id) {
            const staff = staffData.find(s => s.id === id);
            if (!staff) return alert('Staff not found');
            document.getElementById('modalTitle').textContent = 'Update Staff Information';
            document.getElementById('modalForm').innerHTML = `
            <form onsubmit="saveStaff(event, ${id})">
                <div class="form-group"><label>Name *</label><input type="text" value="${escapeAttr(staff.name)}" id="staffName" required></div>
                <div class="form-group">
    <label>Email *</label>
    <input type="email" value="${escapeAttr(staff.email)}" id="staffEmail" required>
    <span id="staffEmailError" style="color:red; font-size:13px; display:none;">Email must end with @ensia.edu.dz</span>
</div>

                <div class="form-group"><label>Phone *</label><input type="tel" value="${escapeAttr(staff.phone)}" id="staffPhone" required></div>
                <div class="form-group"><label>Position *</label><input type="text" value="${escapeAttr(staff.position)}" id="staffPosition" required></div>
                <div class="form-group"><label>Department *</label><input type="text" value="${escapeAttr(staff.department)}" id="staffDepartment" required></div>
                <div class="modal-actions"><button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button><button type="submit" class="btn-save">Save Changes</button></div>
            </form>
        `;
            document.getElementById('updateModal').classList.add('active');
        }

        function addNewStaff() {
            document.getElementById('modalTitle').textContent = 'Add New Staff Member';
            document.getElementById('modalForm').innerHTML = `
            <form onsubmit="saveNewStaff(event)">
                <div class="form-group"><label>Name *</label><input type="text" id="newStaffName" required></div>
                <div class="form-group">
    <label>Email *</label>
    <input type="email" id="newStaffEmail" required>
    <span id="newStaffEmailError" style="color:red; font-size:13px; display:none;">Email must end with @ensia.edu.dz</span>
</div>

                <div class="form-group"><label>Phone *</label><input type="tel" id="newStaffPhone" required></div>
                <div class="form-group"><label>Position *</label><input type="text" id="newStaffPosition" required></div>
                <div class="form-group"><label>Department *</label><input type="text" id="newStaffDepartment" required></div>
                <div class="modal-actions"><button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button><button type="submit" class="btn-save">Add Staff</button></div>
            </form>
        `;
            document.getElementById('updateModal').classList.add('active');
        }

        function saveNewStaff(event) {
            event.preventDefault();
            const emailInput = document.getElementById('newStaffEmail');
const emailError = document.getElementById('newStaffEmailError');

if (!emailInput.value.endsWith('ensia.edu.dz')) {
    emailError.style.display = 'block';
    return; // يمنع الحفظ
} else {
    emailError.style.display = 'none';
}

            const newStaff = {
                id: getNextId(staffData),
                name: document.getElementById('newStaffName').value.trim(),
                email: document.getElementById('newStaffEmail').value.trim(),
                phone: document.getElementById('newStaffPhone').value.trim(),
                position: document.getElementById('newStaffPosition').value.trim(),
                department: document.getElementById('newStaffDepartment').value.trim()
            };
            staffData.push(newStaff);
            saveAll(); renderStaff(); closeModal();
        }

        function saveStaff(event, id) {
            event.preventDefault();
            const emailInput = document.getElementById('staffEmail');
const emailError = document.getElementById('staffEmailError');

if (!emailInput.value.endsWith('ensia.edu.dz')) {
    emailError.style.display = 'block';
    return; // يمنع الحفظ
} else {
    emailError.style.display = 'none';
}

            const staff = staffData.find(s => s.id === id);
            if (!staff) return alert('Staff not found');
            staff.name = document.getElementById('staffName').value.trim();
            staff.email = document.getElementById('staffEmail').value.trim();
            staff.phone = document.getElementById('staffPhone').value.trim();
            staff.position = document.getElementById('staffPosition').value.trim();
            staff.department = document.getElementById('staffDepartment').value.trim();
            saveAll(); renderStaff(); closeModal();
        }

        function deleteStaff(id) {
            if (!confirm('Are you sure you want to delete this staff member?')) return;
            staffData = staffData.filter(s => s.id !== id);
            saveAll(); renderStaff();
        }

        
        function updateBook(id) {
            const book = booksData.find(b => b.id === id);
            if (!book) return alert('Book not found');
            document.getElementById('modalTitle').textContent = 'Update Book Information';
            document.getElementById('modalForm').innerHTML = `
            <form onsubmit="saveBook(event, ${id})">
                <div class="form-group"><label>Title *</label><input type="text" value="${escapeAttr(book.title)}" id="bookTitle" required></div>
                <div class="form-row"><div class="form-group"><label>Author *</label><input type="text" value="${escapeAttr(book.author)}" id="bookAuthor" required></div>
                <div class="form-group"><label>ISBN *</label><input type="text" value="${escapeAttr(book.isbn)}" id="bookIsbn" required></div></div>
                <div class="form-row"><div class="form-group"><label>Category *</label><input type="text" value="${escapeAttr(book.category)}" id="bookCategory" required></div>
                <div class="form-group"><label>Year</label><input type="text" value="${escapeAttr(book.year)}" id="bookYear" required></div></div>
                <div class="form-group"><label>Quantity</label><input type="number" value="${Number(book.quantity)}" id="bookQuantity" min="0" required></div>
                <div class="form-group"><label>Cover Image URL</label><input type="url" value="${escapeAttr(book.cover)}" id="bookCover" onchange="previewBookCover()" required></div>
                <div class="form-group"><label>Preview</label><div class="book-preview"><img src="${escapeAttr(book.cover)}" id="bookCoverPreview" alt="Book cover preview"></div></div>
                <div class="modal-actions"><button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button><button type="submit" class="btn-save">Save Changes</button></div>
            </form>
        `;
            document.getElementById('updateModal').classList.add('active');
        }

        function addNewBook() {
            document.getElementById('modalTitle').textContent = 'Add New Book';
            document.getElementById('modalForm').innerHTML = `
            <form onsubmit="saveNewBook(event)">
                <div class="form-group"><label>Title *</label><input type="text" id="newBookTitle" required></div>
                <div class="form-row"><div class="form-group"><label>Author *</label><input type="text" id="newBookAuthor" required></div>
                <div class="form-group"><label>ISBN *</label><input type="text" id="newBookIsbn" required></div></div>
                <div class="form-row"><div class="form-group"><label>Category *</label><input type="text" id="newBookCategory" required></div>
                <div class="form-group"><label>Year</label><input type="text" id="newBookYear" value="2025" required></div></div>
                <div class="form-group"><label>Quantity</label><input type="number" id="newBookQuantity" min="0" value="1" required></div>
                <div class="form-group"><label>Cover Image URL</label><input type="url" id="newBookCover" onchange="previewNewBookCover()" required></div>
                <div class="form-group"><label>Preview</label><div class="book-preview" id="newBookPreviewContainer" style="display:none;"><img src="" id="newBookCoverPreview" alt="Book cover preview"></div></div>
                <div class="modal-actions"><button type="button" class="btn-cancel" onclick="closeModal()">Cancel</button><button type="submit" class="btn-save">Add Book</button></div>
            </form>
        `;
            document.getElementById('updateModal').classList.add('active');
        }

        function previewBookCover() {
            const url = document.getElementById('bookCover').value;
            const preview = document.getElementById('bookCoverPreview');
            if (url) preview.src = url;
        }

        function previewNewBookCover() {
            const url = document.getElementById('newBookCover').value;
            const preview = document.getElementById('newBookCoverPreview');
            const container = document.getElementById('newBookPreviewContainer');
            if (url) { preview.src = url; container.style.display = 'block'; }
        }

        function saveNewBook(event) {
            event.preventDefault();
            const newBook = {
                id: getNextId(booksData),
                title: document.getElementById('newBookTitle').value.trim(),
                author: document.getElementById('newBookAuthor').value.trim(),
                isbn: document.getElementById('newBookIsbn').value.trim(),
                category: document.getElementById('newBookCategory').value.trim(),
                year: document.getElementById('newBookYear').value.trim(),
                quantity: parseInt(document.getElementById('newBookQuantity').value) || 0,
                cover: document.getElementById('newBookCover').value.trim()
            };
            booksData.push(newBook);
            saveAll(); renderBooks(); closeModal();
        }

        function saveBook(event, id) {
            event.preventDefault();
            const book = booksData.find(b => b.id === id);
            if (!book) return alert('Book not found');
            book.title = document.getElementById('bookTitle').value.trim();
            book.author = document.getElementById('bookAuthor').value.trim();
            book.isbn = document.getElementById('bookIsbn').value.trim();
            book.category = document.getElementById('bookCategory').value.trim();
            book.year = document.getElementById('bookYear').value.trim();
            book.quantity = parseInt(document.getElementById('bookQuantity').value) || 0;
            book.cover = document.getElementById('bookCover').value.trim();
            saveAll(); renderBooks(); closeModal();
        }

        function deleteBook(id) {
            if (!confirm('Are you sure you want to delete this book?')) return;
            booksData = booksData.filter(b => b.id !== id);
            saveAll(); renderBooks();
        }

        
        function closeModal() { document.getElementById('updateModal').classList.remove('active'); }
        document.getElementById('updateModal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });

        
        renderUsers(); renderStaff(); renderBooks();

  

