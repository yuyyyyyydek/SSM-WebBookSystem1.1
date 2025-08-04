
// 获取DOM元素

const readerList = document.getElementById('readerList');
const searchReaderInput = document.getElementById('searchReader-input');
const searchReaderBtn = document.getElementById('searchReaderBtn');
const paginationReader = document.getElementById('pagination4');
const pageReaderInfo = document.getElementById('pageReaderInfo');

let currentReaderPage = 1;
const pageSize3 = 10;

// 加载读者数据


function loadReaders(page = 1, keyword = ''){
    currentReaderPage = page;
    console.log(`请求参数: page=${page}, size=${pageSize3}, keyword=${keyword}`);

    axios.get(`/reader/list?page=${page}&size=${pageSize3}&keyword=${keyword}`)
        .then(response => {
            console.log('响应数据:', response.data); // 添加这行
            const data = response.data;
            renderReaders(data.rows);
            renderReadersPagination(data.total, page);
            pageReaderInfo.innerHTML = `共 ${data.total} 条数据, 当前第 ${page} 页`;
        })
        .catch(error => console.error('Error:', error));
}

// 加载读者数据与渲染读者直接构成了搜索后出现数据的现象和出现搜索后出现的数据
// 渲染读者列表
function renderReaders(readers){
    readerList.innerHTML = '';

    if(!readers || readers.length === 0){
        readerList.innerHTML = '<tr><td colspan="2" class="no-data">暂无读者数据</td></tr>';
        return;
    }

    readers.forEach(reader => {
        const row = document.createElement('tr');
        row.innerHTML =`
            <td>${reader.id}</td>
            <td>${reader.reader}</td>
        `;
        readerList.appendChild(row);
    });
}

// 渲染分页
function renderReadersPagination(totalItems, currentPage){
    const totalPages = Math.ceil(totalItems / pageSize3);
    paginationReader.innerHTML = '';

    // 上一页按钮
    const prevBtn = document.createElement('button');
    prevBtn.className='page_btn_prev';
    prevBtn.innerHTML ='<span class="pageFont">上一页</span>';
    prevBtn.onclick = () => {
        if(currentPage > 1){
            loadReaders(currentPage - 1, searchReaderInput.value);
        }
    };
    paginationReader.appendChild(prevBtn);

    // 当前页显示
    const currentSpan = document.createElement('span');
    currentSpan.className = 'current_page';
    currentSpan.textContent = `第 ${currentPage} 页`;
    paginationReader.appendChild(currentSpan);

    // 页码输入框
    const gotoInput = document.createElement('input');
    gotoInput.type= 'text';
    gotoInput.className = 'goto_page pageFont';
    gotoInput.placeholder= '到第 x 页';
    gotoInput.pattern = '\\d+';
    gotoInput.onchange = (e) => {
        const page = parseInt(e.target.value);
        if(page > 0 && page <= totalPages){
            loadReaders(page, searchReaderInput.value);
        }
    };
    paginationReader.appendChild(gotoInput);

    // 下一页按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page_btn_next';
    nextBtn.innerHTML = '<span class="pageFont">下一页</span>';
    nextBtn.onclick = () => {
        if(currentPage < totalPages){
            loadReaders(currentPage + 1, searchReaderInput.value);
        }
    };
    paginationReader.appendChild(nextBtn);

    // 总页数显示
    const totalSpan = document.createElement('span');
    totalSpan.textContent = `共 ${totalPages} 页`;
    paginationReader.appendChild(totalSpan);
}

// 搜索按钮点击事件
searchReaderBtn.addEventListener('click', () => {
    currentReaderPage = 1;
    loadReaders(currentReaderPage, searchReaderInput.value);
});

loadReaders(currentReaderPage);
document.addEventListener('DOMContentLoaded', () => {
    loadReaders(currentReaderPage);
});

// 读者删除
// 获取DOM元素
const deleteReaderList = document.getElementById('ReaderDeleteList');
const searchReaderToDeleteInput = document.getElementById('deleteReaderId-input');
const searchReaderToDeleteBtn = document.getElementById('searchReaderToDelete');
const deleteReaderBtn = document.getElementById('deleteReaderBtn');

let deleteReaderOfId = null;

searchReaderToDeleteBtn.addEventListener('click', () => {
    const readerIdDelete = searchReaderToDeleteInput.value.trim();
    deleteReaderOfId = readerIdDelete;

    // 验证输入
    if(!readerIdDelete){
        alert('请输入要搜索的读者ID');
        return;
    }

    deleteReaderList.innerHTML = '';

    // 显示加载状态
    deleteReaderList.innerHTML = '<tr><td colspan="2">搜索中...</td></tr>';
// bug
    axios.get(`/reader/${readerIdDelete}`)
        .then(response => {
            const reader = response.data;

            // 更严谨的判断条件
            if(reader && (reader.id || reader.reader)){
                // 清空列表
                deleteReaderList.innerHTML = '';
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${reader.id}</td>
                    <td>${reader.reader}</td>
                `;
                deleteReaderList.appendChild(row);
            } else {
                deleteReaderList.innerHTML = '<tr><td colspan="2">未找到匹配的读者</td></tr>';
            }
        })
        .catch(error => {
            console.error('搜索读者错误:', error);
            if(error.response && error.response.status === 404){
                deleteReaderList.innerHTML = '<tr><td colspan="2">未找到匹配的读者</td></tr>';
            } else {
                deleteReaderList.innerHTML = '<tr><td colspan="2">搜索失败</td></tr>';
            }
        });
});

deleteReaderBtn.addEventListener('click', async() => {
    let deleteReaderId = parseInt(searchReaderToDeleteInput.value.trim());
    // 验证 ID 是否匹配
    if(deleteReaderId !== Number(deleteReaderOfId)){
        alert('请先检查新 ID 对应的读者信息,再进行删除操作！');
        return;
    }
    // 验证输入
    if(!deleteReaderId || isNaN(deleteReaderId)){
        alert('请输入有效的读者ID');
        return;
    }
    // 确认对话框
    if(!confirm(`确定要删除ID为 ${deleteReaderId} 的读者吗？`)){
        return;
    }

    try{
        // 使用await等待异步操作完成
        const response = await axios.delete(`/reader/${deleteReaderOfId}`);

        // 检查响应数据
        if(response.data && response.data.code === 200){
            alert('删除成功');
            // 清空输入和状态
            searchReaderToDeleteInput.value = '';
            deleteReaderOfId = null;
            deleteReaderList.innerHTML = '<tr><td colspan="2">读者已删除</td></tr>';
            loadReaders(currentReaderPage);
        } else {
            throw new Error(response.data?.msg || '删除操作未成功');
        }
    }catch(error){
        console.error('删除失败:', error);
        //更完善的错误信息提取
        let errorMsg = '删除失败';
        if(error.response){
            // 服务器响应了但状态码不是2xx
            errorMsg = error.response.data?.message ||
                error.response.data?.error ||
                error.response.data?.msg ||
                `服务器错误: ${error.response.status}`;
        } else if(error.request){
            // 请求已发出但没有收到响应
            errorMsg = '网络错误, 请检查连接';
        }

        alert(`删除失败: ${errorMsg}`);
    }
});