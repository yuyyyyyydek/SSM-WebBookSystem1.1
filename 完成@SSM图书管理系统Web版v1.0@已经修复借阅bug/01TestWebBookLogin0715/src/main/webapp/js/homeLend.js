// 添加全局变量跟踪当前选中菜单项
// let currentMenuIndex = 0;

// 获取DOM元素
const lenderList = document.getElementById('borrowRecordsBody');
const searchBorrowInput = document.getElementById('searchBorrowInput');
const searchBorrowBtn = document.getElementById('searchBorrowBtn');
const paginationBorrow = document.getElementById('pagination2Borrow');
const pageInfoBorrow = document.getElementById('pageInfo2Borrow');

let currentBorrowPage = 1;
const borrowPageSize = 10;


// 加载借阅记录数据
function loadBorrowRecords(page = 1, keyword = '') {
    axios.get(`/borrow/list?page=${page}&size=${borrowPageSize}&keyword=${keyword}`)
        .then(response => {
            console.log('API Response:', response);
            if(response.data && response.data.rows) {
                const data = response.data;
                renderBorrowRecords(data.rows);
                renderBorrowPagination(data.total, page);
                pageInfoBorrow.textContent = `共 ${data.total} 条数据，当前第 ${page} 页`;
            } else {
                console.error('Invalid response format:', response);
                lenderList.innerHTML = '<tr><td colspan="7" class="no-data">数据格式错误</td></tr>';
            }
        })
        .catch(error => {
            console.error('完整错误对象:', error);
            console.error('错误响应:', error.response);

            let errorMessage = '加载数据失败 (状态码: 500)';
            if (error.response && error.response.data) {
                // 尝试获取后端返回的错误详情
                errorMessage += `<br>错误详情: ${JSON.stringify(error.response.data)}`;
            }

            lenderList.innerHTML = `<tr><td colspan="7" class="no-data">${errorMessage}</td></tr>`;
        });
}
// 渲染借阅记录列表
function renderBorrowRecords(records) {
    lenderList.innerHTML = '';

    if (!records || records.length === 0) {
        lenderList.innerHTML = '<tr><td colspan="7" class="no-data">暂无借阅记录</td></tr>';
        return;
    }

    records.forEach(record => {
        const row = document.createElement('tr');

        // 格式化时间
        let formattedTime = '无时间信息';
        try {
            if(record.time) {
                const date = new Date(record.time);
                if(!isNaN(date.getTime())) {
                    formattedTime = date.toLocaleString();
                }
            }
        } catch(e) {
            console.error('格式化时间错误:', e);
        }

        row.innerHTML = `
            <td>${record.id || '无'}</td>
            <td>${record.bookName || '无'}</td>
            <td>${record.lender || '无'}</td>
            <td>${record.mobile || '无'}</td>
            <td>${record.money || '0'}</td>
<!--            <td>${formattedTime}</td>-->
            <td>${record.time}</td>
            <td>
                <button class="returnBook" data-id="${record.id}" data-book-id="${record.bookId}">归还</button>
            </td>
        `;

        lenderList.appendChild(row);
    });

}

// 添加归还按钮事件
// 使用事件委托代替直接绑定
document.getElementById('borrowRecordsBody').addEventListener('click', function(e) {
    if (e.target.classList.contains('returnBook')) {
        const recordId = parseInt(e.target.getAttribute('data-id'));
        const bookId = parseInt(e.target.getAttribute('data-book-id'));
        returnBook(recordId, bookId);
    }
});


// 归还图书函数
// 归还图书函数
function returnBook(recordId, bookId) {


    if (confirm('确定要归还这本图书吗？')) {
        // 确保参数是数字类型
        const data = {
            id: Number(recordId),
            bookId: Number(bookId)
        };

        axios.post('/borrow/return', data)
            .then(response => {
                if (response.data.code === 200) {
                    alert('归还成功！');
                    loadBorrowRecords(currentBorrowPage, searchBorrowInput.value);
                } else {
                    alert('归还失败: ' + (response.data.msg || '未知错误'));
                }
            })
            .catch(error => {
                let errorMsg = '归还失败: ';
                if (error.response && error.response.data) {
                    errorMsg += error.response.data.msg || JSON.stringify(error.response.data);
                } else {
                    errorMsg += error.message;
                }
                alert(errorMsg);
            });
    }
}



// 渲染借阅记录分页控件
function renderBorrowPagination(totalItems, currentPage) {
    const totalPages = Math.ceil(totalItems / borrowPageSize);
    paginationBorrow.innerHTML = '';

    // 上一页按钮
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page_btn_prev';
    prevBtn.innerHTML = '<span class="pageFont">上一页</span>';
    // prevBtn.disabled = currentPage <= 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentBorrowPage = currentPage - 1;
            loadBorrowRecords(currentBorrowPage, searchBorrowInput.value);
        }
    };
    paginationBorrow.appendChild(prevBtn);

    // 当前页显示
    const currentSpan = document.createElement('span');
    currentSpan.className = 'current_page';
    currentSpan.textContent = `第 ${currentPage} 页`;
    paginationBorrow.appendChild(currentSpan);

    // 页码输入框
    const gotoInput = document.createElement('input');
    gotoInput.type = 'text';
    gotoInput.className = 'goto_page pageFont';
    gotoInput.placeholder = '到第 x 页';
    gotoInput.pattern = '\\d+';
    gotoInput.onchange = (e) => {
        const page = parseInt(e.target.value);
        if (page > 0 && page <= totalPages) {
            currentBorrowPage = page;
            loadBorrowRecords(page, searchBorrowInput.value);
        } else {
            e.target.value = '';
        }
    };
    paginationBorrow.appendChild(gotoInput);

    // 下一页按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page_btn_next';
    nextBtn.innerHTML = '<span class="pageFont">下一页</span>';
    // nextBtn.disabled = currentPage >= totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentBorrowPage = currentPage + 1;
            loadBorrowRecords(currentBorrowPage, searchBorrowInput.value);
        }
    };
    paginationBorrow.appendChild(nextBtn);

    // 总页数显示
    const totalSpan = document.createElement('span');
    totalSpan.className = 'total_pages pageFont';
    totalSpan.textContent = `共 ${totalPages} 页`;
    paginationBorrow.appendChild(totalSpan);
}

// 搜索按钮点击事件
searchBorrowBtn.addEventListener('click', () => {
    currentBorrowPage = 1;
    loadBorrowRecords(currentBorrowPage, searchBorrowInput.value.trim());
});

// 回车键触发搜索
searchBorrowInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        currentBorrowPage = 1;
        loadBorrowRecords(currentBorrowPage, searchBorrowInput.value.trim());
    }
});

// 初始化加载第一页数据
document.addEventListener('DOMContentLoaded', () => {
    loadBorrowRecords();
});

// 获取DOM元素
const lendBookIdInput = document.querySelector('.LendFind input[type="text"]');
const searchLendBtn = document.querySelector('.LendFind button');
const lendBookNameInput = document.querySelector('.lendBookName input');
const lendBookAuthorInput = document.querySelector('.lendBookAuthor input');
const lendBookPriceInput = document.querySelector('.lendBookPrice input');
const lendBookAmountInput = document.querySelector('.lendBookAmount input');
const lendBookTypeInput = document.querySelector('.lendBookType input');
const lendReaderNameInput = document.querySelector('.lendReaderName input');
const lendPhoneInput = document.querySelector('.lendPhone input');
const lendMoneyInput = document.querySelector('.lendMoney input');
const lendTimeInput = document.querySelector('.lendTime input');
const lendBookBtn = document.querySelector('.lendBook button');
// let bookId;
let currentDeleteQueryIdBorrow = null;

// 查询图书信息
searchLendBtn.addEventListener('click', ()=>{
    const bookId = lendBookIdInput.value.trim();
    currentDeleteQueryIdBorrow = bookId;
    if(!bookId){
        alert('请输入图书ID');
        return;
    }
    axios.get(`/book/${bookId}`)
        .then(response => {
            const book = response.data;
            if(book){
                // 填充表单数据
                lendBookNameInput.value = book.bookName;
                lendBookNameInput.readOnly = true;
                lendBookAuthorInput.value = book.bookAuthor;
                lendBookAuthorInput.readOnly = true;
                lendBookPriceInput.value = book.bookPrice;
                lendBookPriceInput.readOnly = true;
                lendBookAmountInput.value = book.bookAmount;
                lendBookAmountInput.readOnly = true;
                lendBookTypeInput.value = book.bookType;
                lendBookTypeInput.readOnly = true;


                // submitBookUpdate();

            } else {
                alert('未找到该图书');
            }
        })
        .catch(error => {
            console.error('查询失败:', error);
            alert('查询图书失败: ' + (error.response?.data?.message || error.message));
            clearBookInputs();

        });


});

// 清空图书信息
function clearBookInputs(){
    lendBookNameInput.value = '';
    lendBookAuthorInput.value = '';
    lendBookPriceInput.value = '';
    lendBookAmountInput.value = '';
    lendBookTypeInput.value = '';
}
// Valid 有效的
function isValidPhone(phone){
    return /^\d{11}$|^\d{13}$/.test(phone);
}

// 清空所有输入
function clearAllInputs(){
    lendBookIdInput.value = '';
    clearBookInputs();
    lendReaderNameInput.value = '';
    lendPhoneInput.value = '';
    lendMoneyInput.value = '';
    lendTimeInput.value = '';
}

// 借阅图书
lendBookBtn.addEventListener('click', () => {

    // 禁用按钮防止重复点击
    // lendBookBtn.disabled = true;
    // lendBookBtn.textContent = '处理中...';
    const bookId = lendBookIdInput.value.trim();


    if (Number(bookId) !== Number(currentDeleteQueryIdBorrow)) {
        alert('请先查询新 ID 对应的图书信息，再进行删除操作！');
        return;
    }

    // // 验证是否已查询图书信息
    // if(!currentDeleteQueryIdBorrow || Number(bookId) !== Number(currentDeleteQueryIdBorrow)) {
    //     alert('请先查询要借阅的图书信息');
    //     return;
    // }


    const bookName = lendBookNameInput.value.trim();
    const bookAuthor = lendBookAuthorInput.value.trim();
    const bookPrice = lendBookPriceInput.value.trim();
    const bookAmount = lendBookAmountInput.value.trim();
    const bookType = lendBookTypeInput.value.trim();
    const lender = lendReaderNameInput.value.trim();
    const mobile = lendPhoneInput.value.trim();
    const money = lendMoneyInput.value.trim();

    const time = lendTimeInput.value.trim();
    // 获取当前时间并格式化为YYYY-MM-DD HH:mm:ss
    // const now = new Date();
    // const time = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    // lendTimeInput.value = time;





    // 验证输入
    if(!bookName || !bookAuthor || !bookPrice || !bookAmount || !bookType || !lender || !mobile || !money){
        alert('请填写完整的借阅信息');
        // lendBookBtn.disabled = false;
        // lendBookBtn.textContent = '借阅';
        return;
    }

    // 验证图书数量
    if(bookAmount <= 0){
        alert('图书数量不足，无法借阅');
        // lendBookBtn.disabled = false;
        // lendBookBtn.textContent = '借阅';
        return;
    }

    // 检查是否为11位或13位纯数字
    if(isValidPhone(mobile)){
        console.log("手机号格式正确");
    } else {
        console.log("手机号格式错误");
        alert('手机号格式错误,应为11或13位数');
        return;
    }
    // 修复: 转换为数字后再比较
    const moneyNum = parseFloat(money);
    const priceNum = parseFloat(bookPrice);


    // 验证押金是否大于图书价格
    if(moneyNum < priceNum){
        alert('借阅押金必须大于图书价格');
        // lendBookBtn.disabled = false;
        // lendBookBtn.textContent = '借阅';
        return;
    }

    // 准备借阅数据
    const borrowData = {
        bookId:parseInt(bookId),
        bookName,
        bookAuthor,
        bookPrice: parseFloat(bookPrice),
        bookAmount: parseInt(bookAmount),
        bookType,
        lender,
        mobile,
        money: parseFloat(money).toFixed(2),
        time
    };



    // 发送借阅请求
    axios.post('/borrow/add', borrowData)
        .then(response => {

            if(response.data.code === 200){
                alert('借阅成功');
                clearAllInputs();
                loadBorrowRecords();
            } else {
                alert('借阅失败:' + (response.data.message || '未知错误'));
            }
        })
        .catch(error => {
            console.error('借阅失败:', error);
            alert('借阅失败:' + (error.response?.data?.message || error.message));
        })
        .finally(() => {
            // lendBookBtn.disabled = false;
            // lendBookBtn.textContent = '借阅';
        });
});

// 以下是借阅图书归还模块
// 获取DOM元素
const searchReturnId = document.getElementById('searchReturnId');
const searchReturnBtn = document.getElementById('searchReturnBtn');
const confirmReturnBtn = document.getElementById('confirmReturnBtn');

// let recordId;
let recordId;
let bookId2;
let currentBorrowRecordId = null; // 存储当前查询到的借阅记录ID
// 查询借阅记录
searchReturnBtn.addEventListener('click', () => {
    const recordId = searchReturnId.value.trim();

    if(!recordId){
        alert('请输入借阅记录ID');
        return;
    }

    // 显示加载状态
    searchReturnBtn.disabled = true;
    searchReturnBtn.textContent = '查询中...';

    axios.get(`/borrow/${recordId}`)
        .then(response => {
            if(response.data.code === 200 && response.data.data){
                const record = response.data.data;
                // 存储原始ID
                currentBorrowRecordId = record.id;
                // 填充表单数据
                document.getElementById('returnBookName').value = record.bookName || '';
                document.getElementById('returnBookAuthor').value = record.bookAuthor || '';
                document.getElementById('returnBookPrice').value = record.bookPrice || '';
                document.getElementById('returnBookAmount').value = record.bookAmount || '';
                document.getElementById('returnBookType').value = record.bookType || '';
                document.getElementById('returnReaderName').value = record.lender || '';
                document.getElementById('returnPhone').value = record.mobile || '';
                document.getElementById('returnMoney').value = record.money || '';
                document.getElementById('returnTime').value = record.time || '';
                bookId2 = record.bookId;
                // 启用归还按钮
                confirmReturnBtn.disabled = false;
            } else {
                alert(response.data.msg || '未找到该借阅记录');
                clearReturnForm();
            }
        })
        .catch(error => {
            console.error('查询失败:', error);
            alert('查询借阅记录失败:' + (error.response?.data?.message || error.message));
            clearReturnForm();
        })
        .finally(() => {
            searchReturnBtn.disabled = false;
            searchReturnBtn.textContent = '查询借阅记录';
        });
    // =====


    // ====
});

// 清空归还表单
function clearReturnForm(){
    document.getElementById('returnBookName').value = '';
    document.getElementById('returnBookAuthor').value = '';
    document.getElementById('returnBookPrice').value = '';
    document.getElementById('returnBookAmount').value = '';
    document.getElementById('returnBookType').value = '';
    document.getElementById('returnReaderName').value = '';
    document.getElementById('returnPhone').value = '';
    document.getElementById('returnMoney').value = '';
    document.getElementById('returnTime').value = '';
    confirmReturnBtn.disabled = true;
}

// 归还图书
confirmReturnBtn.addEventListener('click', () => {
    // const recordId = searchReturnId.value.trim();

    if(!currentBorrowRecordId){
        alert('请先查询要归还的借阅记录');
        return;
    }

    recordId = currentBorrowRecordId;

    if (!recordId) {
        alert('请先查询要归还的借阅记录');
        return;
    }

    // 确保参数是数字类型
    const data = {
        id: Number(recordId),  // 强制转换为数字
        bookId: Number(bookId2) // 强制转换为数字
    };


        // 直接使用查询到的借阅记录ID进行归还
        axios.post('/borrow/return', data)
            .then(response => {
                if (response.data.code === 200) {
                    alert('归还成功!');
                    clearReturnForm();
                    searchReturnId.value = '';
                    loadBorrowRecords();
                } else {
                    alert('归还失败:' + (response.data.msg || '未知错误'));
                }
            })
            .catch(error => {
                console.error('归还失败:', error);
                alert('归还失败:' + (error.response?.data?.message || error.message));
            })
            .finally(() => {
                confirmReturnBtn.disabled = false;
                confirmReturnBtn.textContent = '归还图书';
            });
    // }
});


