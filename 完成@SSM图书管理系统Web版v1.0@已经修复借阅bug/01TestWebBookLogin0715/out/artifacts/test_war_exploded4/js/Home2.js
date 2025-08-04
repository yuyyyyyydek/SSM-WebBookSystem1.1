// 页面加载时获取所有图书
window.onload = function() {

    loadBooks();

    // 搜索按钮点击事件
    document.querySelector('.search button').addEventListener('click', function() {
        const searchText = document.querySelector('.search input').value;
        searchBooks(searchText);
    });
};



// 加载所有图书
function loadBooks() {
    axios.get('/book/list')
        .then(function(response) {
            renderBooks(response.data);
        })
        .catch(function(error) {
            console.error('获取图书列表失败:', error);
        });
}

// 搜索图书
function searchBooks(name) {
    axios.get('/book/search', {
        params: {
            name: name
        }
    })
        .then(function(response) {
            renderBooks(response.data);
        })
        .catch(function(error) {
            console.error('搜索图书失败:', error);
        });
}

// 渲染图书列表到表格
function renderBooks(books) {
    const tbody = document.querySelector('.bookSysSeeTable tbody');
    tbody.innerHTML = ''; // 清空现有内容

    books.forEach(function(book) {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${book.id}</td>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>${book.price}</td>
            <td>${book.amount}</td>
            <td>${book.type}</td>
            <td>
                <button class="bookDelete">删除</button>
                <button class="bookEdit">修改</button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    // 为删除和修改按钮添加事件
    addButtonEvents();
}

// 为删除和修改按钮添加事件
function addButtonEvents() {
    document.querySelectorAll('.bookDelete').forEach(function(button) {
        button.addEventListener('click', function() {
            const bookId = this.closest('tr').cells[0].textContent;
            deleteBook(bookId);
        });
    });

    document.querySelectorAll('.bookEdit').forEach(function(button) {
        button.addEventListener('click', function() {
            const bookId = this.closest('tr').cells[0].textContent;
            editBook(bookId);
        });
    });
}

// 删除图书
function deleteBook(id) {
    if (confirm('确定要删除这本图书吗？')) {
        axios.delete('/book/delete', {
            params: { id: id }
        })
            .then(function(response) {
                alert('删除成功');
                loadBooks(); // 刷新列表
            })
            .catch(function(error) {
                console.error('删除失败:', error);
            });
    }
}

// 编辑图书 - 这里只是示例，实际实现需要跳转到编辑页面或弹出编辑表单
function editBook(id) {
    // 实现编辑逻辑
    console.log('编辑图书ID:', id);
}