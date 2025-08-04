
// 添加全局变量跟踪当前选中菜单项
let currentMenuIndex = 0;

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

        // 绑定查询按钮事件
        document.getElementById('searchBookBtnAndUpdate').addEventListener('click', handleBookSearch);

        // 绑定提交按钮事件
        // document.getElementById('submitUpdateBtn').addEventListener('click', submitBookUpdate);

        // 绑定列表中的修改按钮事件
        bookList.addEventListener('click', function(event) {
            if (event.target.classList.contains('bookEdit')) {
                handleEditBook(event);
            }
        });

        // 检查URL参数(从查询页跳转时带参数)
        // checkUrlParams();
        // setupEditButtons();
        // 其他初始化代码...

    });


    // 只保留一个修改提交事件绑定
    document.getElementById('submitUpdateBtn').addEventListener('click', async function() {



        const bookId = parseInt(document.getElementById('updateBookId').value);
        // console.log("updateBookId",bookId)
        // console.log("currentQueryId-update",currentQueryId)

        if (bookId !== Number(currentUpdateQueryId)) {
            alert('请先查询新 ID 对应的图书信息，再进行修改操作！');
            return;
        }


        // 获取所有输入值
        const bookName = document.getElementById('updateBookName').value.trim();
        const bookAuthor = document.getElementById('updateBookAuthor').value.trim();
        const bookPrice = parseFloat(document.getElementById('updateBookPrice').value);
        const bookAmount = parseInt(document.getElementById('updateBookAmount').value);
        const bookType = document.getElementById('updateBookType').value.trim();


        // 验证输入
        if(isNaN(bookId)){
            showAlert('无效的图书ID', 'error');
            return;
        }

        // 验证所有必填字段
        if (!bookName) {
            alert('图书名称不能为空');
            return;
        }

        if (!bookAuthor) {
            alert('图书作者不能为空');
            return;
        }

        if (isNaN(bookPrice) || bookPrice < 0) {
            alert('请输入有效的图书价格（不能为负数）');
            return;
        }

        if (isNaN(bookAmount) || bookAmount < 0) {
            alert('请输入有效的图书数量（不能为负数）');
            return;
        }

        if (!bookType) {
            alert('图书类型不能为空');
            return;
        }


        // 获取值 修改的图书数量与价格不能为负数
        //验证价格和数量不为负数
        if(bookPrice == null || bookPrice < 0){
            alert('图书价格不能为负数');
            return;
        }
        if(bookAmount == null ||bookAmount < 0){
            alert('图书数量不能为负数');
            return;
        }


        // 准备数据
        const updateBook = {
            id: bookId,
            bookName: bookName,
            bookAuthor: document.getElementById('updateBookAuthor').value.trim(),
            bookPrice: parseFloat(document.getElementById('updateBookPrice').value) || 0,
            bookAmount: parseInt(document.getElementById('updateBookAmount').value) || 0,
            bookType: document.getElementById('updateBookType').value.trim()
        };

        try {
            // 显示加载状态
            const submitBtn = document.getElementById('submitUpdateBtn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> 提交中...';

            // 发送请求
            const response = await axios.put(`/book/${bookId}`, updateBook, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if(response.data && response.data.code === 200) {
                showAlert('修改成功', 'success');
                alert('修改成功');
                // 刷新图书列表
                loadBooks(currentPage, searchInput.value);
                // 可选：返回查询界面
                // document.getElementById('bookSysSeeImpl').style.display = 'block';
                // document.getElementById('updateBookModule').style.display = 'none';
            } else {
                throw new Error(response.data?.msg || '修改失败');
            }
        } catch (error) {
            console.error('修改失败:', error);
            const errorMsg = error.response?.data?.message ||
                error.response?.data?.error ||
                error.message;
            showAlert(`修改失败: ${errorMsg}`, 'error');
        } finally {
            const submitBtn = document.getElementById('submitUpdateBtn');
            submitBtn.disabled = false;
            submitBtn.textContent = '修改';
        }
    });

    // 显示提示信息
    function showAlert(message, type) {
        // 移除旧的提示
        const oldAlert = document.querySelector('.alert');
        if(oldAlert) oldAlert.remove();

        // 创建新的提示
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.textContent = message;
        document.body.appendChild(alertDiv);

        // 3秒后自动消失
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }

// 显示修改模块
    function showUpdateModule() {
        const module = document.getElementById('updateBookModule');
        const seeModule = document.getElementById('bookSysSeeImpl');

        if (!module || !seeModule) return;

        seeModule.style.display = 'none';
        module.style.display = 'block';

        // 添加高亮效果
        module.classList.add('highlight');
        setTimeout(() => {
            module.classList.remove('highlight');
        }, 2000);
    }



    /**
     * 提交图书修改
     */
    async function submitBookUpdate() {
        const bookId = document.getElementById('updateBookId').value;
        const bookName = document.getElementById('updateBookName').value;

        const bookAuthor = document.getElementById('addBookAuthor').value.trim();
        const bookPrice = parseFloat(document.getElementById('addBookPrice').value);
        const bookAmount = parseInt(document.getElementById('addBookAmount').value);
        const bookType = document.getElementById('addBookType').value.trim();


        console.log(bookId);

        if (!bookId) {
            showAlert('请先查询要修改的图书', 'error');
            return;
        }

        if (!bookName) {
            alert('图书名称不能为空');
            showAlert('图书名称不能为空', 'error');
            return;
        }


        const updatedBook = {
            id: parseInt(bookId),
            bookName: bookName,
            bookAuthor: document.getElementById('updateBookAuthor').value,
            bookPrice: parseFloat(document.getElementById('updateBookPrice').value) || 0,
            bookAmount: parseInt(document.getElementById('updateBookAmount').value) || 0,
            bookType: document.getElementById('updateBookType').value
        };

        try {
            // 显示加载状态
            const submitBtn = document.getElementById('submitUpdateBtn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> 提交中...';

            const response = await axios.put(`/book/${bookId}`, updatedBook, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.data && response.data.code === 200) {
                showAlert('修改成功', 'success');
                // 刷新列表
                loadBooks(currentPage, searchInput.value);
            } else {
                throw new Error(response.data?.msg || '修改失败');
            }
        } catch (error) {
            //console.error('修改失败:', error);
            const errorMsg = error.response?.data?.message ||
                error.response?.data?.error ||
                error.message;
            //showAlert(`修改失败: ${errorMsg}`, 'error');
        } finally {
            const submitBtn = document.getElementById('submitUpdateBtn');
            submitBtn.disabled = false;
            submitBtn.textContent = '修改';
        }
    }





    // 存储当前查询的图书ID
    let currentUpdateQueryId = null;
    // 修改按钮绑定事件
    document.getElementById('searchBookBtnAndUpdate').addEventListener('click', function(){
        const bookId = document.getElementById('updateBookId').value;
        if(!bookId){
            alert('请输入图书ID');
            return;
        }

        axios.get(`/book/${bookId}`)
            .then(response => {
                const book = response.data;
                if(book){
                    // 填充表单数据
                    document.getElementById('updateBookName').value = book.bookName;
                    document.getElementById('updateBookAuthor').value = book.bookAuthor;
                    document.getElementById('updateBookPrice').value = book.bookPrice;
                    document.getElementById('updateBookAmount').value = book.bookAmount;
                    document.getElementById('updateBookType').value = book.bookType;

                    currentUpdateQueryId = bookId;
                    // console.log("currentQueryId",currentQueryId);
                    // console.log("bookId", bookId)

                    // submitBookUpdate();

                } else {
                    alert('未找到该图书');
                }
            })
            .catch(error => {
                console.error('查询失败:', error);
                alert('查询图书失败: ' + (error.response?.data?.message || error.message));

            });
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

        // 激活左侧菜单的"修改图书"选项
        activateMenuItem('修改图书');

        // 跳转到修改模块


        // 跳转到修改图书模块
        showUpdateModule();

        const menuItems = document.querySelectorAll('.menu dl dd');
        menuItems.forEach((item, index) => {
            if(item.textContent.trim() === '修改图书'){
                currentMenuIndex = index;
            }
        });

        // 高亮显示修改模块
        document.getElementById('updateBookModule').style.border = "2px solid #009688";
        setTimeout(() => {
            document.getElementById('updateBookModule').style.border = "1px solid red";
        }, 2000);

    }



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
    }

    // 激活左侧修改图书菜单栏
    function activateMenuItem(menuText) {
        // 找到所有菜单项
        const menuItems = document.querySelectorAll('.menu dl dd');

        // 先移除所有active类
        menuItems.forEach(item => {
            item.classList.remove('active');
        });

        // 找到对应的菜单项并激活
        menuItems.forEach(item => {
            if (item.textContent.trim() === menuText) {
                item.classList.add('active');

                // 显示对应的内容区域
                const index = Array.from(menuItems).indexOf(item);
                const contentItems = document.querySelectorAll('.right .item');
                contentItems.forEach(content => {
                    content.style.display = 'none';
                });
                contentItems[index].style.display = 'block';

                // 确保父级dt是展开状态
                const parentDt = item.closest('dl').querySelector('dt');
                const triangle = parentDt.querySelector('.triangle');
                const groupIndex = Array.from(dts).indexOf(parentDt);

                groups[groupIndex].forEach(dd => {
                    dd.style.display = 'block';
                });
                triangle.innerHTML = "▲";

                // 更新全局index变量
                window.currentMenuIndex = index;
            }
        });
    }

    // 初始加载数据
    loadBooks(currentPage);


});


// 全局变量存储原始ID
let currentUpdateBookId = null;
// 查询图书数据
// 查询图书信息
async function handleBookSearch() {
    const bookId = document.getElementById('updateBookId').value.trim();

    if (!bookId) {
        alert('请输入图书ID');
        return;
    }

    try {
        const response = await axios.get(`/book/${bookId}`);
        const book = response.data;

        if (book) {
            currentUpdateBookId = bookId;
            // 填充表单数据
            document.getElementById('updateBookName').value = book.bookName;
            document.getElementById('updateBookAuthor').value = book.bookAuthor;
            document.getElementById('updateBookPrice').value = book.bookPrice;
            document.getElementById('updateBookAmount').value = book.bookAmount;
            document.getElementById('updateBookType').value = book.bookType;
        } else {
            alert('未找到该图书');
        }
    } catch (error) {
        console.error('查询失败:', error);
        alert('查询图书失败: ' + (error.response?.data?.message || error.message));
    }
}


let currentDeleteQueryId = null;

// 查询要删除的图书,实现了查不到404错误，出现弹窗，显示没有找到图书
document.getElementById('searchBookToDelete').addEventListener('click',async function(){
    const bookId = document.getElementById('deleteBookId').value.trim();
    currentDeleteQueryId = bookId;
    if(!bookId){
        alert('请输入图书ID');
        return;
    }

    try{
        const response = await axios.get(`/book/${bookId}`);
        const book = response.data;

        if(book){
            // 填充表单数据
            document.getElementById('deleteBookName').value= book.bookName;
            document.getElementById('deleteBookAuthor').value = book.bookAuthor;
            document.getElementById('deleteBookPrice').value = book.bookPrice;
            document.getElementById('deleteBookAmount').value = book.bookAmount;
            document.getElementById('deleteBookType').value = book.bookType;

        } else {
            alert('未找到该图书');
            clearDeleteForm();
        }
    } catch(error){
        console.error('查询失败:', error);
        if(error.response && error.response.status === 404){
            alert('没有查询到该图书');
        } else {
            alert('查询图书失败:' + (error.response?.data?.message || error.message));
        }
        clearDeleteForm();

    }

});


// 确认删除图书
document.getElementById('confirmDeleteBtn').addEventListener('click', async function(){
    const bookId = parseInt(document.getElementById('deleteBookId').value.trim());

    if(!bookId){
        alert('请先查询要删除的图书');
        return;
    }


    if (bookId !== Number(currentDeleteQueryId)) {
        alert('请先查询新 ID 对应的图书信息，再进行删除操作！');
        return;
    }


    if(!confirm(`确定要删除ID为 ${bookId} 的图书吗？`)){
        return;
    }

    try{
        const response = await axios.delete(`/book/${bookId}`);
        if(response.data && response.data.code === 200){
            alert('删除成功');
            clearDeleteForm();
            // 如果需要，可以刷新图书列表
            loadBooks(currentPage, searchInput.value);
        } else{
            throw new Error(response.data?.msg || '删除失败');
        }
    } catch(error){
        console.error('删除失败:', error);
        const errorMsg = error.response?.data?.message ||
                        error.response?.data?.error||
                        error.message;
        alert(`删除失败: ${errorMsg})`);
    }

});

// 清空删除表单
function clearDeleteForm(){
    document.getElementById('deleteBookId').value = '';
    document.getElementById('deleteBookName').value = '';
    document.getElementById('deleteBookAuthor').value = '';
    document.getElementById('deleteBookPrice').value = '';
    document.getElementById('deleteBookAmount').value = '';
    document.getElementById('deleteBookType').value = '';

}
// 添加响应拦截器
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response) {
            if (error.response.status === 404) {
                error.message = '没有查询到该图书';
            }
            // 其他状态码处理...
        }
        return Promise.reject(error);
    }
);


// 以下是图书增添相关
// 重置表单
document.getElementById('resetAddForm').addEventListener('click', function(){
    document.getElementById('addBookName').value = '';
    document.getElementById('addBookAuthor').value = '';
    document.getElementById('addBookPrice').value = '';
    document.getElementById('addBookAmount').value = '';
    document.getElementById('addBookType').value = '';
});

// 提交新增图书
document.getElementById('submitAddBook').addEventListener('click', async function(){
    const bookName = document.getElementById('addBookName').value.trim();
    const bookAuthor = document.getElementById('addBookAuthor').value.trim();
    const bookPrice = parseFloat(document.getElementById('addBookPrice').value);
    const bookAmount = parseInt(document.getElementById('addBookAmount').value);
    const bookType = document.getElementById('addBookType').value.trim();

    // 简单验证
    if(!bookName){
        alert('图书名称不能为空');
        return;
    }

    if(!bookAuthor){
        alert('图书作者不能为空');
        return;
    }
    if(isNaN(bookPrice) || bookPrice <= 0){
        alert('请输入有效的图书价格');
        return;
    }
    if(isNaN(bookAmount) || bookAmount <= 0){
        alert('请输入有效的图书数量');
        return;
    }
    if(!bookType){
        alert('图书类型不能为空')
        return;
    }

    const newBook = {
        bookName: bookName,
        bookAuthor: bookAuthor,
        bookPrice: bookPrice,
        bookAmount: bookAmount,
        bookType: bookType
    };

    try{
        // 显示加载状态
        const submitBtn = document.getElementById('submitAddBook');
        submitBtn.disabled = true;
        submitBtn.textContent = '添加中...';

        const  response = await axios.post('/book', newBook);

        if(response.data && response.data.code === 200){
            alert('图书添加成功');
            // 重置表单
            document.getElementById('resetAddForm').click();
            // 可选: 刷新图书列表
            loadBooks(currentPage);
        } else{
            throw new Error(response.data?.msg || '添加失败');
        }
    } catch (error){
        console.error('添加失败:', error);
        const errorMsg = error.response?.data?.message ||
                        error.response?.data?.error ||
                        error.message;
        alert(`添加失败: ${errorMsg}`);
    } finally{
        const submitBtn = document.getElementById('submitAddBook');
        submitBtn.disabled = false;
        submitBtn.textContent = '添加';
    }


});



// 以下内容是左侧菜单栏

var add = document.querySelectorAll(".menu dl dd");
var aitem = document.querySelectorAll(".right .item");
const dl = document.querySelector('.menu dl');
const dts = dl.querySelectorAll('.menu dt');
const triangles = document.querySelectorAll(".triangle");

// 给dd元素添加点击事件，点击后切换对应content-item元素的显示状态
var index = 0;

for (var i = 0; i < add.length; i++) {
    add[i].index = i;
    add[i].onclick = function () {
        // 移除所有active类
        add.forEach(item => item.className= "");
        //隐藏所有内容区域
        aitem.forEach(item => item.style.display = "none");

        // 设置当前选中项
        this.className = "active";
        aitem[this.index].style.display = "block";
        index = this.index;

    }
}

// 将dl中的dd元素按照dt分组
const groups = [];
let currentGroup = [];
for (const child of dl.children) {
    if (child.tagName === 'DT') {
        if (currentGroup.length > 0) {
            groups.push(currentGroup);
        }
        currentGroup = [];
    } else {
        currentGroup.push(child);
    }
}
if (currentGroup.length > 0) {
    groups.push(currentGroup);
}
//console.log(groups);

// 默认dd元素隐藏
for (var i = 0; i < groups.length; i++) {
    // for (var j = 0; j < groups[i].length; j++) {
    //   groups[i][j].style.display = "none";
    // }
    groups[i].forEach(function (dd) {
        dd.style.display = "none";
    })
}

// 给dt元素添加点击事件，点击后切换对应dd元素的显示状态
for (var i = 0; i < dts.length; i++) {
    dts[i].index = i;
    dts[i].onclick = function () {
        for (var j = 0; j < groups[this.index].length; j++) {
            if (groups[this.index][j].style.display == "none") {
                groups[this.index][j].style.display = "block";
                triangles[this.index].innerHTML = "▲";
            } else {
                groups[this.index][j].style.display = "none";
                triangles[this.index].innerHTML = "▼";
            }
        }

    }
}


const reset = document.querySelector(".submitBook button:nth-child(1)");
const oinputs = document.querySelectorAll(".addContent input");

reset.onclick = function () {
    for (let i = 0; i < oinputs.length; i++) {
        oinputs[i].value = "";
    }
}




