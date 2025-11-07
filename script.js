// 等待页面所有元素加载完成后执行（避免找不到元素）
document.addEventListener('DOMContentLoaded', () => {
    // 1. 主页：点击 "Click to say hello to me" 按钮弹窗
    const greetBtn = document.getElementById('greetBtn');
    if (greetBtn) {
        greetBtn.addEventListener('click', () => {
            // 英文问候弹窗（适配你的页面风格）
            alert('Hi there! I\'m uu 😊\nWelcome to my personal homepage—so glad you came!');
        });
    }

    // 2. 联系页：表单提交验证（英文提示）
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            // 获取输入框内容
            const name = document.getElementById('name').value.trim(); // trim() 去除前后空格
            const message = document.getElementById('message').value.trim();

            // 验证：名字和留言都不能为空
            if (name && message) {
                alert(`Thank you for your message, ${name}!\nYour message: ${message}\nI'll get back to you as soon as possible! 😊`);
                // 清空表单
                document.getElementById('contactForm').reset();
            } else {
                alert('Oops! Please fill in both your name and message.');
            }
        });
    }
});
