// 获取DOM元素

const lenderListR = document.getElementById('borrowRecordsBodyR');
const searchBorrowInputR = document.getElementById('searchBorrowInputR');
const searchBorrowBtnR = document.getElementById('searchBorrowBtnR');
const paginationBorrowR = document.getElementById('pagination3BorrowR');
const pageInfoBorrowR = document.getElementById('pageInfo2BorrowR');

let currentBorrowPageR = 1;
const borrowPageSizeR = 10;


// 加载借阅记录数据
function loadBorrowRecordsR(page = 1, keyword = '') {
    axios.get(`/borrow/list?page=${page}&size=${borrowPageSizeR}&keyword=${keyword}`)
        .then(response => {
            console.log('API Response:', response);
            if(response.data && response.data.rows) {
                const data = response.data;
                renderBorrowRecordsR(data.rows);
                renderBorrowPaginationR(data.total, page);
                pageInfoBorrowR.textContent = `共 ${data.total} 条数据，当前第 ${page} 页`;
            } else {
                console.error('Invalid response format:', response);
                lenderListR.innerHTML = '<tr><td colspan="7" class="no-data">数据格式错误</td></tr>';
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

            lenderListR.innerHTML = `<tr><td colspan="7" class="no-data">${errorMessage}</td></tr>`;
        });
}
// 渲染借阅记录列表
function renderBorrowRecordsR(records) {
    lenderListR.innerHTML = '';

    if (!records || records.length === 0) {
        lenderListR.innerHTML = '<tr><td colspan="7" class="no-data">暂无借阅记录</td></tr>';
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
          
        `;

        lenderListR.appendChild(row);
    });

}

// 添加归还按钮事件
// 使用事件委托代替直接绑定
document.getElementById('borrowRecordsBodyR').addEventListener('click', function(e) {
    if (e.target.classList.contains('returnBook')) {
        const recordId = parseInt(e.target.getAttribute('data-id'));
        const bookId = parseInt(e.target.getAttribute('data-book-id'));
        returnBookR(recordId, bookId);
    }
});

// 归还图书函数
// 归还图书函数
function returnBookR(recordId, bookId) {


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
                    loadBorrowRecordsR(currentBorrowPageR, searchBorrowInputR.value);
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
function renderBorrowPaginationR(totalItems, currentPage) {
    const totalPages = Math.ceil(totalItems / borrowPageSizeR);
    paginationBorrowR.innerHTML = '';

    // 上一页按钮
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page_btn_prev';
    prevBtn.innerHTML = '<span class="pageFont">上一页</span>';
    // prevBtn.disabled = currentPage <= 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentBorrowPageR = currentPage - 1;
            loadBorrowRecordsR(currentBorrowPageR, searchBorrowInputR.value);
        }
    };
    paginationBorrowR.appendChild(prevBtn);

    // 当前页显示
    const currentSpan = document.createElement('span');
    currentSpan.className = 'current_page';
    currentSpan.textContent = `第 ${currentPage} 页`;
    paginationBorrowR.appendChild(currentSpan);

    // 页码输入框
    const gotoInput = document.createElement('input');
    gotoInput.type = 'text';
    gotoInput.className = 'goto_page pageFont';
    gotoInput.placeholder = '到第 x 页';
    gotoInput.pattern = '\\d+';
    gotoInput.onchange = (e) => {
        const page = parseInt(e.target.value);
        if (page > 0 && page <= totalPages) {
            currentBorrowPageR = page;
            loadBorrowRecordsR(page, searchBorrowInputR.value);
        } else {
            e.target.value = '';
        }
    };
    paginationBorrowR.appendChild(gotoInput);

    // 下一页按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page_btn_next';
    nextBtn.innerHTML = '<span class="pageFont">下一页</span>';
    // nextBtn.disabled = currentPage >= totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentBorrowPageR = currentPage + 1;
            loadBorrowRecordsR(currentBorrowPageR, searchBorrowInputR.value);
        }
    };
    paginationBorrowR.appendChild(nextBtn);

    // 总页数显示
    const totalSpan = document.createElement('span');
    totalSpan.className = 'total_pages pageFont';
    totalSpan.textContent = `共 ${totalPages} 页`;
    paginationBorrowR.appendChild(totalSpan);
}

// 搜索按钮点击事件
searchBorrowBtnR.addEventListener('click', () => {
    currentBorrowPage = 1;
    loadBorrowRecordsR(currentBorrowPageR, searchBorrowInputR.value.trim());
});

// 回车键触发搜索
searchBorrowInputR.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        currentBorrowPage = 1;
        loadBorrowRecordsR(currentBorrowPageR, searchBorrowInputR.value.trim());
    }
});

// 初始化加载第一页数据
document.addEventListener('DOMContentLoaded', () => {
    loadBorrowRecordsR();
});

// 以下是读者端 图书借阅模块
// 获取DOM元素
const lendBookIdInputR = document.querySelector('.LendFind input[type="text"]');
const searchLendBtnR = document.querySelector('.LendFind button');
const lendBookNameInputR = document.querySelector('.lendBookName input');
const lendBookAuthorInputR = document.querySelector('.lendBookAuthor input');
const lendBookPriceInputR = document.querySelector('.lendBookPrice input');
const lendBookAmountInputR = document.querySelector('.lendBookAmount input');
const lendBookTypeInputR = document.querySelector('.lendBookType input');
const lendReaderNameInputR = document.querySelector('.lendReaderName input');
const lendPhoneInputR = document.querySelector('.lendPhone input');
const lendMoneyInputR = document.querySelector('.lendMoney input');
const lendTimeInputR = document.querySelector('.lendTime input');
const lendBookBtnR = document.querySelector('.lendBook button');
// let bookIdR;

let currentDeleteQueryIdBorrowR = null;

// 查询图书信息
searchLendBtnR.addEventListener('click', ()=>{
    const bookIdR = lendBookIdInputR.value.trim();
    currentDeleteQueryIdBorrowR = bookIdR;
    if(!bookIdR){
        alert('请输入图书ID');
        return;
    }
    axios.get(`/book/${bookIdR}`)
        .then(response => {
            const book = response.data;
            if(book){
                // 填充表单数据
                lendBookNameInputR.value = book.bookName;
                lendBookNameInputR.readOnly = true;
                lendBookAuthorInputR.value = book.bookAuthor;
                lendBookAuthorInputR.readOnly = true;
                lendBookPriceInputR.value = book.bookPrice;
                lendBookPriceInputR.readOnly = true;
                lendBookAmountInputR.value = book.bookAmount;
                lendBookAmountInputR.readOnly = true;
                lendBookTypeInputR.value = book.bookType;
                lendBookTypeInputR.readOnly = true;


                // submitBookUpdate();

            } else {
                alert('未找到该图书');
            }
        })
        .catch(error => {
            console.error('查询失败:', error);
            alert('查询图书失败: ' + (error.response?.data?.message || error.message));
            clearBookInputsR();

        });


});

// 清空图书信息
function clearBookInputsR(){
    lendBookNameInputR.value = '';
    lendBookAuthorInputR.value = '';
    lendBookPriceInputR.value = '';
    lendBookAmountInputR.value = '';
    lendBookTypeInputR.value = '';
}
// Valid 有效的
function isValidPhoneR(phone){
    return /^\d{11}$|^\d{13}$/.test(phone);
}

// 清空所有输入
function clearAllInputsR(){
    lendBookIdInputR.value = '';
    clearBookInputsR();
    lendReaderNameInputR.value = '';
    lendPhoneInputR.value = '';
    lendMoneyInputR.value = '';
    lendTimeInputR.value = '';
}

// 借阅图书
lendBookBtnR.addEventListener('click', () => {

    // 禁用按钮防止重复点击
    // lendBookBtnR.disabled = true;
    // lendBookBtnR.textContent = '处理中...';
    const bookIdR = lendBookIdInputR.value.trim();

    if(Number(bookIdR) !== Number(currentDeleteQueryIdBorrowR)){
        alert('请先查询新 ID 对应的图书信息，再进行删除操作！');
        return;
    }



    // bookId = lendBookIdInput.value.trim();
    const bookName = lendBookNameInputR.value.trim();
    const bookAuthor = lendBookAuthorInputR.value.trim();
    const bookPrice = lendBookPriceInputR.value.trim();
    const bookAmount = lendBookAmountInputR.value.trim();
    const bookType = lendBookTypeInputR.value.trim();
    const lender = lendReaderNameInputR.value.trim();
    const mobile = lendPhoneInputR.value.trim();
    const money = lendMoneyInputR.value.trim();

    const time = lendTimeInputR.value.trim();
    // 获取当前时间并格式化为YYYY-MM-DD HH:mm:ss
    // const now = new Date();
    // const time = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    // lendTimeInput.value = time;





    // 验证输入
    if(!bookName || !bookAuthor || !bookPrice || !bookAmount || !bookType || !lender || !mobile || !money){
        alert('请填写完整的借阅信息');
        // lendBookBtnR.disabled = false;
        // lendBookBtnR.textContent = '借阅';
        return;
    }

    // 验证图书数量
    if(bookAmount <= 0){
        alert('图书数量不足，无法借阅');
        // lendBookBtnR.disabled = false;
        // lendBookBtnR.textContent = '借阅';
        return;
    }

    // 准备借阅数据
    const borrowData = {
        bookId: bookIdR,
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
    // 修复: 转换为数字后再比较
    const moneyNumR = parseFloat(money);
    const priceNumR = parseFloat(bookPrice);

    // 检查是否为11位或13位纯数字
    if(isValidPhoneR(mobile)){
        console.log("手机号格式正确");
    } else {
        console.log("手机号格式错误");
        alert('手机号格式错误,应为11或13位数');
        return;
    }

    // 验证押金是否大于图书价格
    if(moneyNumR < priceNumR){
        alert('借阅押金必须大于图书价格');
        // lendBookBtnR.disabled = false;
        // lendBookBtnR.textContent = '借阅';
        return;
    }

    // 发送借阅请求
    axios.post('/borrow/add', borrowData)
        .then(response => {

            if(response.data.code === 200){
                alert('借阅成功');
                clearAllInputsR();
                loadBorrowRecordsR();
            } else {
                alert('借阅失败:' + (response.data.message || '未知错误'));
            }
        })
        .catch(error => {
            console.error('借阅失败:', error);
            alert('借阅失败:' + (error.response?.data?.message || error.message));
        })
        .finally(() => {
            // lendBookBtnR.disabled = false;
            // lendBookBtnR.textContent = '借阅';
        });
});

// 读者端 以下是借阅图书归还模块
// 获取DOM元素
// 以下是借阅图书归还模块
// 获取DOM元素
const searchReturnIdR = document.getElementById('searchReturnIdR');
const searchReturnBtnR = document.getElementById('searchReturnBtnR');
const confirmReturnBtnR = document.getElementById('confirmReturnBtnR');

// let recordId;
let recordId;
let bookId2;
let currentBorrowRecordIdR = null; // 存储当前查询到的借阅记录ID
// 查询借阅记录
searchReturnBtnR.addEventListener('click', () => {
    const recordIdR = searchReturnIdR.value.trim();

    if(!recordIdR){
        alert('请输入借阅记录ID');
        return;
    }

    // 显示加载状态
    searchReturnBtnR.disabled = true;
    searchReturnBtnR.textContent = '查询中...';

    axios.get(`/borrow/${recordIdR}`)
        .then(response => {
            if(response.data.code === 200 && response.data.data){
                const record = response.data.data;
                // 存储原始ID
                currentBorrowRecordIdR = record.id;
                // 填充表单数据
                document.getElementById('returnBookNameR').value = record.bookName || '';
                document.getElementById('returnBookAuthorR').value = record.bookAuthor || '';
                document.getElementById('returnBookPriceR').value = record.bookPrice || '';
                document.getElementById('returnBookAmountR').value = record.bookAmount || '';
                document.getElementById('returnBookTypeR').value = record.bookType || '';
                document.getElementById('returnReaderNameR').value = record.lender || '';
                document.getElementById('returnPhoneR').value = record.mobile || '';
                document.getElementById('returnMoneyR').value = record.money || '';
                document.getElementById('returnTimeR').value = record.time || '';
                bookId2 = record.bookId;
                // 启用归还按钮
                confirmReturnBtnR.disabled = false;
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
            searchReturnBtnR.disabled = false;
            searchReturnBtnR.textContent = '查询借阅记录';
        });
    // =====


    // ====
});

// 清空归还表单
function clearReturnForm(){
    document.getElementById('returnBookNameR').value = '';
    document.getElementById('returnBookAuthorR').value = '';
    document.getElementById('returnBookPriceR').value = '';
    document.getElementById('returnBookAmountR').value = '';
    document.getElementById('returnBookTypeR').value = '';
    document.getElementById('returnReaderNameR').value = '';
    document.getElementById('returnPhoneR').value = '';
    document.getElementById('returnMoneyR').value = '';
    document.getElementById('returnTimeR').value = '';
    confirmReturnBtnR.disabled = true;
}

// 归还图书
confirmReturnBtnR.addEventListener('click', () => {
    // const recordId = searchReturnId.value.trim();

    if(!currentBorrowRecordIdR){
        alert('请先查询要归还的借阅记录');
        return;
    }

    recordId = currentBorrowRecordIdR;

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
                searchReturnIdR.value = '';
                loadBorrowRecordsR();
            } else {
                alert('归还失败:' + (response.data.msg || '未知错误'));
            }
        })
        .catch(error => {
            console.error('归还失败:', error);
            alert('归还失败:' + (error.response?.data?.message || error.message));
        })
        .finally(() => {
            confirmReturnBtnR.disabled = false;
            confirmReturnBtnR.textContent = '归还图书';
        });
    // }
});