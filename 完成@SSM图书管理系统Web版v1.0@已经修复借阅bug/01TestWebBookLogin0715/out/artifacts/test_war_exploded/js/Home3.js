// // 页面加载时获取所有图书
// document.addEventListener('DOMContentLoaded', function() {
//     initializeBookSystem();
// });
//
// function initializeBookSystem() {
//     loadBooks();
//
//     // 搜索按钮点击事件
//     document.querySelector('.search button').addEventListener('click', function() {
//         const searchText = document.querySelector('.search input').value.trim();
//         if (searchText) {
//             searchBooks(searchText);
//         } else {
//             loadBooks(); // 如果搜索框为空，重新加载所有图书
//         }
//     });
//
//     // 添加回车键搜索支持
//     document.querySelector('.search input').addEventListener('keypress', function(e) {
//         if (e.key === 'Enter') {
//             const searchText = this.value.trim();
//             if (searchText) {
//                 searchBooks(searchText);
//             } else {
//                 loadBooks();
//             }
//         }
//     });
// }
//
//
//
// // 修改你的axios请求，明确指定Accept头
// function loadBooks() {
//     showLoading(true);
//     axios.get('/book/list', {
//         headers: {
//             'Accept': 'application/json'  // 明确要求JSON响应
//         }
//     })
//         .then(function(response) {
//             renderBooks(response.data);
//         })
//         .catch(function(error) {
//             console.error('获取图书列表失败:', error);
//             showError('获取图书列表失败: ' + (error.response?.data?.message || error.message));
//         })
//         .finally(function() {
//             showLoading(false);
//         });
// }
//
//
//
// // 加载所有图书
// // function loadBooks() {
// //     showLoading(true);
// //     axios.get('/book/list', {
// //         headers: {
// //             'Accept': 'application/json'
// //         }
// //     })
// //         .then(function(response) {
// //             renderBooks(response.data);
// //         })
// //         .catch(function(error) {
// //             showError('获取图书列表失败', error);
// //         })
// //         .finally(function() {
// //             showLoading(false);
// //         });
// // }
//
// // 搜索图书
// function searchBooks(name) {
//     showLoading(true);
//     axios.get('/book/search', {
//         params: { name: name },
//         headers: {
//             'Accept': 'application/json'
//         }
//     })
//         .then(function(response) {
//             if (response.data.length === 0) {
//                 showMessage('没有找到匹配的图书');
//             }
//             renderBooks(response.data);
//         })
//         .catch(function(error) {
//             showError('搜索图书失败', error);
//         })
//         .finally(function() {
//             showLoading(false);
//         });
// }
//
// // 渲染图书列表到表格
// function renderBooks(books) {
//     const tbody = document.querySelector('.bookSysSeeTable tbody');
//     tbody.innerHTML = ''; // 清空现有内容
//
//     if (books.length === 0) {
//         tbody.innerHTML = '<tr><td colspan="7" class="no-data">暂无数据</td></tr>';
//         return;
//     }
//
//     books.forEach(function(book) {
//         const tr = document.createElement('tr');
//         tr.dataset.id = book.id; // 存储图书ID在行元素上
//
//         tr.innerHTML = `
//             <td>${book.id}</td>
//             <td>${book.name}</td>
//             <td>${book.author}</td>
//             <td>${formatPrice(book.price)}</td>
//             <td>${book.amount}</td>
//             <td>${book.type}</td>
//             <td>
//                 <button class="bookDelete btn btn-danger">删除</button>
//                 <button class="bookEdit btn btn-primary">修改</button>
//             </td>
//         `;
//
//         tbody.appendChild(tr);
//     });
//
//     addButtonEvents();
// }
//
// // 为删除和修改按钮添加事件
// function addButtonEvents() {
//     // 使用事件委托提高性能
//     document.querySelector('.bookSysSeeTable').addEventListener('click', function(e) {
//         const row = e.target.closest('tr');
//         if (!row) return;
//
//         const bookId = row.dataset.id;
//
//         if (e.target.classList.contains('bookDelete')) {
//             deleteBook(bookId);
//         } else if (e.target.classList.contains('bookEdit')) {
//             editBook(bookId);
//         }
//     });
// }
//
// // 删除图书
// function deleteBook(id) {
//     if (confirm('确定要删除这本图书吗？此操作不可恢复！')) {
//         showLoading(true);
//         axios.delete(`/book/delete/${id}`, {
//             headers: {
//                 'Accept': 'application/json'
//             }
//         })
//             .then(function(response) {
//                 showMessage('删除成功');
//                 loadBooks(); // 刷新列表
//             })
//             .catch(function(error) {
//                 showError('删除失败', error);
//             })
//             .finally(function() {
//                 showLoading(false);
//             });
//     }
// }
//
// // 编辑图书
// function editBook(id) {
//     // 跳转到编辑页面或打开模态框
//     window.location.href = `/book/edit/${id}`;
//     // 或者使用模态框:
//     // openEditModal(id);
// }
//
// // 辅助函数
// function showLoading(show) {
//     const loader = document.getElementById('loadingIndicator') || createLoader();
//     loader.style.display = show ? 'block' : 'none';
// }
//
// function createLoader() {
//     const loader = document.createElement('div');
//     loader.id = 'loadingIndicator';
//     loader.style.cssText = `
//         position: fixed;
//         top: 50%;
//         left: 50%;
//         transform: translate(-50%, -50%);
//         padding: 20px;
//         background: rgba(0,0,0,0.7);
//         color: white;
//         border-radius: 5px;
//         display: none;
//         z-index: 1000;
//     `;
//     loader.textContent = '加载中...';
//     document.body.appendChild(loader);
//     return loader;
// }
//
// function showError(message, error) {
//     console.error(message, error);
//     alert(`${message}: ${error.response?.data?.message || error.message}`);
// }
//
// function showMessage(message) {
//     const msgElement = document.getElementById('messageIndicator') || createMessageElement();
//     msgElement.textContent = message;
//     msgElement.style.display = 'block';
//     setTimeout(() => msgElement.style.display = 'none', 3000);
// }
//
// function createMessageElement() {
//     const msgElement = document.createElement('div');
//     msgElement.id = 'messageIndicator';
//     msgElement.style.cssText = `
//         position: fixed;
//         top: 20px;
//         right: 20px;
//         padding: 10px 20px;
//         background: #4CAF50;
//         color: white;
//         border-radius: 4px;
//         display: none;
//         z-index: 1000;
//     `;
//     document.body.appendChild(msgElement);
//     return msgElement;
// }
//
// function formatPrice(price) {
//     return '¥' + parseFloat(price).toFixed(2);
// }


// 分割线   下面是2025.7.20新加内容
// 获取DOM元素


const searchInput = document.querySelector('#bookSysSeeIndex .search input');
const searchBtn = document.querySelector('#bookSysSeeIndex .search button');
const bookTableBody = document.querySelector('#bookSysSeeIndex .bookSysSeeTable tbody');

// 加载所有图书
function loadAllBooks() {
    axios.get('/book/list', {
        headers: {
            'Accept': 'application/json'
        }
    })
        .then(response => {
            renderBooks(response.data);
        })
        .catch(error => {
            console.error('获取图书列表失败:', error);
        });
}

// 搜索图书
function searchBooks() {
    const bookName = searchInput.value.trim();
    if (bookName === '') {
        loadAllBooks();
        return;
    }

    axios.get('/book/search', {
        params: {
            name: bookName
        }
    })
        .then(response => {
            renderBooks(response.data);
        })
        .catch(error => {
            console.error('搜索图书失败:', error);
        });
}

// 渲染图书数据到表格
function renderBooks(books) {
    bookTableBody.innerHTML = ''; // 清空表格

    if (books.length === 0) {
        bookTableBody.innerHTML = '<tr><td colspan="7">没有找到图书数据</td></tr>';
        return;
    }

    books.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.bookName}</td>
            <td>${book.bookAuthor}</td>
            <td>${book.bookPrice}</td>
            <td>${book.bookAmount}</td>
            <td>${book.bookType}</td>
            <td>
                <button class="bookDelete">删除</button>
                <button class="bookEdit">修改</button>
            </td>
        `;
        bookTableBody.appendChild(row);
    });
}

// 添加事件监听器
searchBtn.addEventListener('click', searchBooks);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBooks();
    }
});

// 页面加载时获取所有图书
document.addEventListener('DOMContentLoaded', loadAllBooks);



document.addEventListener('DOMContentLoaded', function() {
    // 获取搜索框和按钮
    const searchInput = document.querySelector('.search input');
    const searchBtn = document.querySelector('.search button');
    const tbody = document.querySelector('.bookSysSeeTable tbody');

    // 加载图书数据
    function loadBooks(keyword = '') {
        let url = '/book/list';
        if (keyword) {
            url = `/book/search?name=${encodeURIComponent(keyword)}`;
        }

        fetch(url)
            .then(response => response.json())
            .then(data => {
                renderBooks(data);
            })
            .catch(error => {
                console.error('Error:', error);
                tbody.innerHTML = '<tr><td colspan="7">加载数据失败</td></tr>';
            });
    }

    // 渲染图书数据
    function renderBooks(books) {
        tbody.innerHTML = '';

        if (books.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7">没有找到图书</td></tr>';
            return;
        }

        books.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.id}</td>
                <td>${book.bookName}</td>
                <td>${book.bookAuthor}</td>
                <td>${book.bookPrice}</td>
                <td>${book.bookAmount}</td>
                <td>${book.bookType}</td>
                <td>
                    <button class="bookDelete">删除</button>
                    <button class="bookEdit">修改</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // 搜索按钮点击事件
    searchBtn.addEventListener('click', function() {
        loadBooks(searchInput.value.trim());
    });

    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loadBooks(searchInput.value.trim());
        }
    });

    // 初始加载所有图书
    loadBooks();
});