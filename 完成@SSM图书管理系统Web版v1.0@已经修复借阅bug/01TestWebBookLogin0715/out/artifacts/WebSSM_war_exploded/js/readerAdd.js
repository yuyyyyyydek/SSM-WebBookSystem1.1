// 读者账号注册
// 获取DOM元素
const addReaderName = document.getElementById('addReaderName');
const addReaderPassword = document.getElementById('addReaderPassword');
const addReaderPasswordRepeat = document.getElementById('addReaderPasswordRepeat');
const addReaderBtn = document.getElementById('addReaderBtn');

addReaderBtn.addEventListener('click', async() => {
    const addReaderNameR = addReaderName.value;
    const addReaderPasswordR = addReaderPassword.value;
    const addReaderPasswordRepeatR = addReaderPasswordRepeat.value;

    // 简单验证
    if(!addReaderNameR){
        alert('新增读者名不能为空');
        return;
    }
    if(addReaderNameR.length > 12){
        alert('读者名长度不能超过12位');
        return;
    }
    if(/[\s]/.test(addReaderNameR)){
        alert('读者名不能包含空格或其他空白字符');
        return;
    }
    if(!addReaderPasswordR){
        alert('新增读者密码不能为空');
        return;
    }
    if(/[\s]/.test(addReaderPasswordR)){
        alert('密码不能包含空格或其他空白字符');
        return;
    }
    if(/^\s+|\s+$/.test(addReaderPasswordR)){
        alert('密码首尾不能有空格');
        return;
    }
    if(!addReaderPasswordRepeatR){
        alert('重复输入的读者密码不能为空');
        return;
    }
    if(addReaderPasswordR !== addReaderPasswordRepeatR){
        alert('两次输入的密码不一致');
        return;
    }

    const newReader = {
        reader: addReaderNameR,
        readerPassword: addReaderPasswordR
    }

    try{
        // 显示加载状态
        addReaderBtn.disabled = true;
        addReaderBtn.textContent = '添加中...';

        const response = await axios.post('/reader',newReader);

        if(response.data && response.data.code === 200){
            alert('新增读者成功');
            // 重置表单
            addReaderName.value = '';
            addReaderPassword.value = '';
            addReaderPasswordRepeat.value = '';
            // 刷新读者列表(不必要)
        } else {
            throw new Error(response.data?.msg || '添加失败');
        }
    } catch(error){
        console.error('添加失败',error);
        const errorMsg = error.response?.data?.message ||
                        error.response?.data?.error ||
                        error.message;
        alert(`添加失败: ${errorMsg}`);
    } finally {
        addReaderBtn.disabled = false;
        addReaderBtn.textContent = '注册读者';
    }

});