// bug = 130

// 获取DOM元素
const adminList = document.getElementById('adminList');
const searchAdminInput = document.getElementById('searchAdmin-input');
const searchAdminBtn = document.getElementById('searchAdminBtn');
const paginationAdmin = document.getElementById('pagination3');
const pageAdminInfo = document.getElementById('pageAdminInfo');

let currentAdminPage = 1;
const pageSize2 = 10;

// 加载用户数据
function loadAdmins(page = 1, keyword = '') {
    currentAdminPage = page; // 更新当前页码
    axios.get(`/user/list?page=${page}&size=${pageSize2}&keyword=${keyword}`)
        .then(response => {
            const data = response.data;
            renderAdmins(data.rows);
            renderAdminsPagination(data.total, page);
            pageAdminInfo.innerHTML = `共 ${data.total} 条数据, 当前第 ${page} 页`;
        })
        .catch(error => console.error('Error: ', error));
}
// 加载用户数据与渲染用户直接构成了搜索后出现数据的现象和出现搜索后出现的数据
// 渲染用户列表（改进版）
function renderAdmins(admins) {
    adminList.innerHTML = '';

    if(!admins || admins.length === 0) {
        adminList.innerHTML = '<tr><td colspan="2" class="no-data">暂无用户数据</td></tr>';
        return;
    }

    admins.forEach(admin => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${admin.id}</td>
            <td>${admin.admini}</td>
        `;
        adminList.appendChild(row);
    });
}

// 渲染分页（保持不变）
function renderAdminsPagination(totalItems, currentPage) {
    const totalPages = Math.ceil(totalItems / pageSize2);
    paginationAdmin.innerHTML = '';

    // 上一页按钮
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page_btn_prev';
    prevBtn.innerHTML = '<span class="pageFont">上一页</span>';
    prevBtn.onclick = () => {
        if(currentPage > 1) {
            loadAdmins(currentPage - 1, searchAdminInput.value);
        }
    };
    paginationAdmin.appendChild(prevBtn);

    // 当前页显示
    const currentSpan = document.createElement('span');
    currentSpan.className = 'current_page';
    currentSpan.textContent = `第 ${currentPage} 页`;
    paginationAdmin.appendChild(currentSpan);

    // 页码输入框
    const gotoInput = document.createElement('input');
    gotoInput.type = 'text';
    gotoInput.className = 'goto_page pageFont';
    gotoInput.placeholder = '到第 x 页';
    gotoInput.pattern = '\\d+';
    gotoInput.onchange = (e) => {
        const page = parseInt(e.target.value);
        if(page > 0 && page <= totalPages) {
            loadAdmins(page, searchAdminInput.value);
        }
    };
    paginationAdmin.appendChild(gotoInput);

    // 下一页按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page_btn_next';
    nextBtn.innerHTML ='<span class="pageFont">下一页</span>';
    nextBtn.onclick = () => {
        if(currentPage < totalPages) {
            loadAdmins(currentPage + 1, searchAdminInput.value)
        }
    };
    paginationAdmin.appendChild(nextBtn);

    // 总页数显示
    const totalSpan = document.createElement('span');
    totalSpan.className = 'total_pages pageFont';
    totalSpan.textContent = `共 ${totalPages} 页`;
    paginationAdmin.appendChild(totalSpan);
}

// 搜索按钮点击事件
searchAdminBtn.addEventListener('click', () => {
    currentAdminPage = 1;
    loadAdmins(currentAdminPage, searchAdminInput.value);
});

loadAdmins(currentAdminPage);

// 用户删除
// 获取DOM元素
const deleteAdminList = document.getElementById('AdminDeleteList');
const searchAdminToDeleteInput = document.getElementById('deleteAdminId');
const searchAdminToDeleteBtn = document.getElementById('searchAdminToDelete');
const deleteAdminBtn = document.getElementById('deleteAdminBtn');

let deleteAdminOfId = null;

searchAdminToDeleteBtn.addEventListener('click', () => {
    const adminIdDelete = searchAdminToDeleteInput.value.trim();
    deleteAdminOfId = adminIdDelete;

    // 验证输入
    if(!adminIdDelete){
        alert('请输入要搜索的用户ID');
        return;
    }

    deleteAdminList.innerHTML ='';

    // 显示加载状态
    deleteAdminList.innerHTML = '<tr><td colspan="2">搜索中...</td></tr>';
// bug
    axios.get(`/user/${adminIdDelete}`)
        .then(response => {
            const admin = response.data;

            // 更严谨的判断条件
            if (admin && (admin.id || admin.username || admin.admini)) {
                // 清空列表
                deleteAdminList.innerHTML = '';
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${admin.id}</td>
                    <td>${admin.admini || admin.username}</td>
                `;
                deleteAdminList.appendChild(row);
            } else {
                deleteAdminList.innerHTML = '<tr><td colspan="2">未找到匹配的用户</td></tr>';
            }
        })
        .catch(error => {
            console.error('搜索管理员错误:', error);
            if(error.response && error.response.status === 404){
                deleteAdminList.innerHTML = '<tr><td colspan="2">未找到匹配的用户</td></tr>';
            } else {
                deleteAdminList.innerHTML = '<tr><td colspan="2">搜索失败</td></tr>';
            }

        });
});


deleteAdminBtn.addEventListener('click', async() => {
    let deleteAdminId = parseInt(searchAdminToDeleteInput.value.trim());
    // 验证ID是否匹配
    if(deleteAdminId !== Number(deleteAdminOfId)){
        alert('请先查询新 ID 对应的用户信息,再进行删除操作！')
        return;
    }
    // 验证输入
    if(!deleteAdminId || isNaN(deleteAdminId)){
        alert('请输入有效的用户ID');
        return;
    }
    // 确认对话框
    if(!confirm(`确定要删除ID为 ${deleteAdminId} 的用户吗？`)){
        return;
    }

    try{
        // 使用await等待异步操作完成
        const response = await axios.delete(`/user/${deleteAdminOfId}`);

        // 检查响应数据
        if(response.data && response.data.code === 200){
            alert('删除成功');
            // 刷新用户列表
            loadAdmins(currentAdminPage);
            // 清空输入和状态
            searchAdminToDeleteInput.value = '';
            deleteAdminOfId = null;
            deleteAdminList.innerHTML = '<tr><td colspan="2">用户已删除</td></tr>';

        } else {
            throw new Error(response.data?.msg || '删除操作未成功');
        }
    } catch(error){
        console.error('删除失败:', error);
        // 更完善的错误信息提取
        let errorMsg = '删除失败';
        if(error.response && error.response.data){
            errorMsg = error.response.data.msg ||
                error.response.data.message ||
                error.response.data.error ||
                `服务器错误: ${error.response.status}`;
        } else if (error.request){
            // 请求已发出但没有收到响应
            errorMsg = '网络错误, 请检查连接';
        } else {
            // 其它错误
            errorMsg = error.message || '未知错误';
        }

        // alert(`删除失败: ${errorMsg}`);
        alert(errorMsg);
    }
});

// 新增用户账号
// 提交新增用户账号
const addAdminName = document.getElementById('addAdminName');
const addAdminPassword = document.getElementById('addAdminPassword');
const addAdminPasswordRepeat = document.getElementById('addAdminPasswordRepeat');
const addAdminBtn = document.getElementById('addAdminBtn');

addAdminBtn.addEventListener('click', async () => {
    const addAdminNameC = addAdminName.value;
    const addAdminPasswordC = addAdminPassword.value;
    const addAdminPasswordRepeatC = addAdminPasswordRepeat.value;

    // 简单验证
    if(!addAdminNameC){
        alert('新增管理员用户名不能为空');
        return;
    }
    if(addAdminNameC.length > 12){
        alert('用户名长度不能超过12位');
        return;
    }
    if(/[\s]/.test(addAdminNameC)){
        alert('用户名不能包含空格或其他空白字符');
        return;
    }
    if(!addAdminPasswordC){
        alert('新增管理员用户的密码不能为空');
        return;
    }
    if(/[\s]/.test(addAdminPasswordC)){
        alert('密码不能包含空格或其他空白字符');
        return;
    }
    if(/^\s+|\s+$/.test(addAdminPasswordC)){
        alert('密码首尾不能有空格');
        return;
    }
    if(!addAdminPasswordRepeatC){
        alert('重复输入的用户密码不能为空');
        return;
    }

    if(addAdminPasswordC !== addAdminPasswordRepeatC){
        alert('两次输入的密码不一致');
        return;
    }

    const newAdmin = {
        admini: addAdminNameC,
        admpass: addAdminPasswordC
    }

    try{
        // 显示加载状态
        addAdminBtn.disabled = true;
        addAdminBtn.textContent = '添加中...';

        const response = await axios.post('/user', newAdmin);

        if(response.data && response.data.code === 200){
            alert('新增管理员用户成功');
            // 重置表单
            addAdminName.value = '';
            addAdminPassword.value = '';
            addAdminPasswordRepeat.value = '';
            // 可选: 刷新用户列表
            loadAdmins(currentAdminPage);
        } else {
            throw new Error(response.data?.msg || '添加失败');
        }
    } catch (error) {
        console.error('添加失败:', error);
        const errorMsg = error.response?.data?.message ||
            error.response?.data?.error ||
            error.message;
        alert(`添加失败: ${errorMsg}`);
    } finally {
        addAdminBtn.disabled = false;
        addAdminBtn.textContent = '添加';
    }

});
