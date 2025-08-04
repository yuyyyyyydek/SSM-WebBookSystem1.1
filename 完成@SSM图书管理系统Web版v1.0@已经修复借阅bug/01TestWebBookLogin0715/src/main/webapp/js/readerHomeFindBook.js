document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM已加载，开始初始化');

    // 获取DOM元素
    const bookList = document.getElementById('bookList');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('searchBtn');
    const pagination = document.getElementById('pagination');
    const pageInfo = document.getElementById('pageInfo');

    let currentPage = 1;
    const pageSize = 10;

    // 初始加载数据 - 只调用一次
    loadInitialData();



    // 搜索按钮事件 - 只绑定一次
    searchBtn.addEventListener('click', function() {
        currentPage = 1;
        loadBooks(currentPage, searchInput.value.trim());
    });

    // 搜索框回车事件
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            currentPage = 1;
            loadBooks(currentPage, this.value.trim());
        }
    });

    // 初始数据加载函数
    function loadInitialData() {
        loadBooks(currentPage, '');
    }

    // 加载图书数据
    function loadBooks(page, keyword) {
        // 修正API路径，去掉多余斜杠
        const url = `/book/reader/list?page=${page}&size=${pageSize}` +
            (keyword ? `&keyword=${encodeURIComponent(keyword)}` : '');

        console.log('请求URL:', url);

        // 显示加载状态
        pageInfo.textContent = '数据加载中...';

        axios.get(url)
            .then(response => {
                console.log('响应数据:', response.data);
                const data = response.data;

                if (!data) {
                    console.error('返回数据为空');
                    pageInfo.textContent = '未获取到数据';
                    return;
                }

                renderBooks(data.list || data.rows || []);
                renderPagination(data.total || 0, page);
                pageInfo.textContent = `共 ${data.total} 条数据，当前第 ${page} 页`;
            })
            .catch(error => {
                console.error('请求失败:', error);
                pageInfo.textContent = '数据加载失败: ' + (error.message || '未知错误');
                // 显示空状态
                bookList.innerHTML = '<tr><td colspan="6" class="no-data">数据加载失败，请重试</td></tr>';
            });
    }

    // 渲染图书列表
    function renderBooks(books) {
        console.log('渲染图书列表，数量:', books.length);
        bookList.innerHTML = '';

        if (books.length === 0) {
            bookList.innerHTML = '<tr><td colspan="6" class="no-data">暂无图书数据</td></tr>';
            return;
        }

        // 使用文档片段提高性能
        const fragment = document.createDocumentFragment();

        books.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.id}</td>
                <td>${book.bookName}</td>
                <td>${book.bookAuthor}</td>
                <td>${book.bookPrice}</td>
                <td>${book.bookAmount}</td>
                <td>${book.bookType}</td>
            `;
            fragment.appendChild(row);
        });

        bookList.appendChild(fragment);
    }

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
                loadBooks(currentPage - 1, searchInput.value.trim());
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
        gotoInput.addEventListener('change', function(e) {
            const page = parseInt(e.target.value);
            if (page > 0 && page <= totalPages) {
                loadBooks(page, searchInput.value.trim());
            }
        });
        pagination.appendChild(gotoInput);

        // 下一页按钮
        const nextBtn = document.createElement('button');
        nextBtn.className = 'page_btn_next';
        nextBtn.innerHTML = '<span class="pageFont">下一页</span>';
        nextBtn.onclick = () => {
            if (currentPage < totalPages) {
                loadBooks(currentPage + 1, searchInput.value.trim());
            }
        };
        pagination.appendChild(nextBtn);

        // 总页数显示
        const totalSpan = document.createElement('span');
        totalSpan.className = 'total_pages pageFont';
        totalSpan.textContent = `共 ${totalPages} 页`;
        pagination.appendChild(totalSpan);
    }
});
