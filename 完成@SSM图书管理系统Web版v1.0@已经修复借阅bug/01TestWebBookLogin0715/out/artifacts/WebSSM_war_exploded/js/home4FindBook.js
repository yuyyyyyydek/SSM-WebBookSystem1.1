// 获取DOM元素
const bookList = document.getElementById('bookList');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('searchBtn');
const pagination = document.getElementById('pagination');
const pageInfo = document.getElementById('pageInfo');



let currentPage = 1;
const pageSize = 10;

// 加载图书数据
function loadBooks(page = 1, keyword = '') {
    axios.get(`/book/list?page=${page}&size=${pageSize}&keyword=${keyword}`)
        .then(response => {
            const data = response.data;
            // 渲染图书列表
            renderBooks(data.rows);
            // 渲染分页信息
            renderPagination(data.total, page);
            // 显示分页信息
            pageInfo.innerHTML = `共 ${data.total} 条数据，当前第 ${page} 页`;
        })
        .catch(error => console.error('Error:', error));
}

// 渲染图书列表
function renderBooks(books) {
    bookList.innerHTML = '';

    if (!books || books.length === 0) {
        bookList.innerHTML = '<tr><td colspan="7" class="no-data">暂无图书数据</td></tr>';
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
                <button class="bookEdit" data-id="${book.id}"
                        data-name="${book.bookName}"
                        data-author="${book.bookAuthor}"
                        data-price="${book.bookPrice}"
                        data-amount="${book.bookAmount}"
                        data-type="${book.bookType}">修改</button>
                <button class="bookDelete" data-id="${book.id}">删除</button>
            </td>
        `;

        bookList.appendChild(row);
    });



}

// 删除图书
async function handleDeleteBook(event) {
    const bookId = event.target.getAttribute('data-id');
    if (!confirm(`确定要删除ID为 ${bookId} 的图书吗？`)) return;

    try {
        const response = await axios.delete(`/book/${bookId}`);
        console.log('删除响应:', response); // 添加这行查看完整响应

        if (response.data.code === 200) {
            alert('删除成功');
            loadBooks(currentPage, searchInput.value);
        } else {
            throw new Error(response.data.msg || '删除失败');
        }
    } catch (error) {
        console.error('删除失败详情:', {
            error: error,
            response: error.response, // 添加这行获取服务器响应
            config: error.config
        });

        const message = error.response?.data?.message
            || error.response?.data?.error
            || error.message;
        alert(`删除失败: ${message}`);
    }
}
// 以上是新增内容 0727
// -------------------------

// 渲染分页控件
function renderPagination(totalItems, currentPage) {
    const totalPages = Math.ceil(totalItems / pageSize);
    pagination.innerHTML = '';

    // 上一页按钮
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page_btn_prev';
    prevBtn.innerHTML = '<span class="pageFont">上一页</span>';
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            loadBooks(currentPage - 1, searchInput.value);
        }
    };
    pagination.appendChild(prevBtn);

    // 当前页显示
    const currentSpan = document.createElement('span');
    currentSpan.className = 'current_page';
    currentSpan.textContent = `第 ${currentPage} 页`;
    pagination.appendChild(currentSpan);

    // 页码输入框
    const gotoInput = document.createElement('input');
    gotoInput.type = 'text';
    gotoInput.className = 'goto_page pageFont';
    gotoInput.placeholder = '到第 x 页';
    gotoInput.pattern = '\\d+';
    gotoInput.onchange = (e) => {
        const page = parseInt(e.target.value);
        if (page > 0 && page <= totalPages) {
            loadBooks(page, searchInput.value);
        }
    };
    pagination.appendChild(gotoInput);

    // 下一页按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page_btn_next';
    nextBtn.innerHTML = '<span class="pageFont">下一页</span>';
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            loadBooks(currentPage + 1, searchInput.value);
        }
    };
    pagination.appendChild(nextBtn);

    // 总页数显示
    const totalSpan = document.createElement('span');
    totalSpan.className = 'total_pages pageFont';
    totalSpan.textContent = `共 ${totalPages} 页`;
    pagination.appendChild(totalSpan);
}

// 搜索按钮点击事件
searchBtn.addEventListener('click', () => {
    currentPage = 1;
    loadBooks(currentPage, searchInput.value);
});

// 初始加载数据
 loadBooks(currentPage);

// 以下是新增内容

// 在页面加载时只绑定一次事件监听
document.addEventListener('DOMContentLoaded', function() {
    // 使用事件委托处理删除和修改按钮点击
    bookList.addEventListener('click', function(event) {
        if (event.target.classList.contains('bookDelete')) {
            handleDeleteBook(event);
        } else if (event.target.classList.contains('bookEdit')) {
             handleEditBook(event);
        }
    });


// 处理编辑按钮点击
    function handleEditBook(event) {
        const bookId = event.target.getAttribute('data-id');
        const bookName = event.target.getAttribute('data-name');
        const bookAuthor = event.target.getAttribute('data-author');
        const bookPrice = event.target.getAttribute('data-price');
        const bookAmount = event.target.getAttribute('data-amount');
        const bookType = event.target.getAttribute('data-type');

        // 填充表单数据
        document.getElementById('updateBookId').value = bookId;
        document.getElementById('updateBookName').value = bookName;
        document.getElementById('updateBookAuthor').value = bookAuthor;
        document.getElementById('updateBookPrice').value = bookPrice;
        document.getElementById('updateBookAmount').value = bookAmount;
        document.getElementById('updateBookType').value = bookType;

        // 跳转到修改模块

        bookSysSeeImpl
        //document.getElementById('updateBookModule').scrollIntoView({ behavior: 'smooth' });

        showUpdateModule();
        // 高亮显示修改模块
        document.getElementById('updateBookModule').style.border = "2px solid #009688";
        setTimeout(() => {
            document.getElementById('updateBookModule').style.border = "1px solid red";
        }, 2000);
    }

// 添加查询按钮事件
    document.getElementById('searchBookBtn').addEventListener('click', function() {
        const bookId = document.getElementById('updateBookId').value;
        if (!bookId) {
            alert('请输入图书ID');
            return;
        }

        axios.get(`/book/${bookId}`)
            .then(response => {
                const book = response.data;
                document.getElementById('updateBookName').value = book.bookName;
                document.getElementById('updateBookAuthor').value = book.bookAuthor;
                document.getElementById('updateBookPrice').value = book.bookPrice;
                document.getElementById('updateBookAmount').value = book.bookAmount;
                document.getElementById('updateBookType').value = book.bookType;
            })
            .catch(error => {
                console.error('查询失败:', error);
                alert('查询图书失败: ' + (error.response?.data?.message || error.message));
            });
    });

// 添加提交修改按钮事件
    document.getElementById('submitUpdateBtn').addEventListener('click', function() {
        const bookId = document.getElementById('updateBookId').value;
        const updatedBook = {
            id: bookId,
            bookName: document.getElementById('updateBookName').value,
            bookAuthor: document.getElementById('updateBookAuthor').value,
            bookPrice: document.getElementById('updateBookPrice').value,
            bookAmount: document.getElementById('updateBookAmount').value,
            bookType: document.getElementById('updateBookType').value
        };

        if (!bookId || !updatedBook.bookName) {
            alert('请填写完整的图书信息');
            return;
        }

        axios.put('/book/book', updatedBook)
            .then(response => {
                if (response.data.code === 200) {
                    alert('修改成功');
                    // 刷新列表
                    loadBooks(currentPage, searchInput.value);
                } else {
                    throw new Error(response.data.msg || '修改失败');
                }
            })
            .catch(error => {
                console.error('修改失败:', error);
                alert('修改失败: ' + (error.response?.data?.message || error.message));
            });
    });


    function showUpdateModule() {
        const module = document.getElementById('updateBookModule');
        const Seemodule = document.getElementById('bookSysSeeImpl')
        //module.click();
        // 1. 确保模块存在
        if (!module) {
            console.error('修改模块未找到');
            return;
        }

        // 2. 确保模块可见（移除可能存在的隐藏样式）
        Seemodule.style.display = 'none';

        module.style.display = 'block';
        // module.style.visibility = 'visible';
        // module.style.opacity = '1';

        // 3. 滚动到模块位置
        // setTimeout(() => {
        //     module.scrollIntoView({
        //         behavior: 'smooth',
        //         block: 'start' // 或 'center', 'end'
        //     });
        // }, 100); // 小延迟确保DOM更新
    }


    // 初始加载数据
    loadBooks(currentPage);


});
