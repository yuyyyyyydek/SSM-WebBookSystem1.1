// 页面加载时执行

function homeWelcomeUser() {
// 发送GET请求获取当前用户信息
    axios.get('/currentUser')
        .then(response => {
            // 请求成功,获取用户名
            const username = response.data.username;
            // 设置欢迎消息
            document.getElementById('displayUsername').textContent = `欢迎你,${username} `;
        })
        .catch(() => {
            // 请求失败(未登录), 跳转到登录页
            window.location.href = '/login';
        });

// 为退出按钮添加点击事件监听器
    document.getElementById('logoutBtn').addEventListener('click', function () {
        // 发送POST请求到/logout
        axios.post('/logout')
            .then(() => {
                // 退出登录, 跳转到登录页
                window.location.href = '/toIndex';
            });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    homeWelcomeUser();
});