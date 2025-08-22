// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('中国教育考试网 - 四六级成绩查询系统已启动');
    addDemoData();
    
    // 设置当前时间
    updateTime();
    setInterval(updateTime, 60000); // 每分钟更新一次时间
    
    // 初始化成绩切换功能
    initScoreSwitcher();
});

// 更新状态栏时间
function updateTime() {
    const now = new Date();
    const timeString = now.getHours().toString().padStart(2, '0') + ':' + 
                      now.getMinutes().toString().padStart(2, '0');
    
    const timeElement = document.querySelector('.time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// 查询成绩功能
function queryScores() {
    const examSubject = document.getElementById('exam-subject').value;
    const name = document.getElementById('name').value;
    const idNumber = document.getElementById('id-number').value;
    
    // 验证表单
    if (!examSubject) {
        alert('请选择考试科目');
        return;
    }
    
    if (!name.trim()) {
        alert('请输入姓名');
        return;
    }
    
    if (!idNumber.trim()) {
        alert('请输入证件号码');
        return;
    }
    
    // 模拟查询过程
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // 检查是否是示例数据
        if (isDemoData(name, idNumber, examSubject)) {
            showResult(name, idNumber, examSubject);
        } else {
            // 模拟查询失败
            alert('未找到相关成绩信息，请检查输入信息是否正确');
        }
    }, 1500);
}

// 检查是否是示例数据
function isDemoData(name, idNumber, examSubject) {
    const demoData = [
        {
            name: '徐远桥',
            idNumber: '42108120050212063X',
            examSubject: 'CET6',
            totalScore: '577',
            school: '上海大学',
            oralLevel: '优秀'
        },
        {
            name: '张三',
            idNumber: '123456789012345',
            examSubject: 'CET6',
            totalScore: '425',
            school: '北京大学',
            oralLevel: '良好'
        },
        {
            name: '李四',
            idNumber: '123456789012346',
            examSubject: 'CET6',
            totalScore: '398',
            school: '清华大学',
            oralLevel: '合格'
        }
    ];
    
    return demoData.some(data => 
        data.name === name && 
        data.idNumber === idNumber && 
        data.examSubject === examSubject
    );
}

// 显示查询结果
function showResult(name, idNumber, examSubject) {
    // 隐藏登录界面
    document.getElementById('login-section').style.display = 'none';
    
    // 显示结果界面
    const resultSection = document.getElementById('result-section');
    resultSection.style.display = 'block';
    
    // 更新结果信息
    document.getElementById('result-name').textContent = name;
    document.getElementById('result-id').textContent = idNumber;
    
    // 根据考试科目更新标题
    const sectionTitle = resultSection.querySelector('.section-title');
    if (examSubject === 'CET4') {
        sectionTitle.textContent = '全国大学英语四级考试(CET4)成绩列表';
    } else {
        sectionTitle.textContent = '全国大学英语六级考试(CET6)成绩列表';
    }
    
    // 更新成绩信息（这里使用徐远桥的数据作为示例）
    if (name === '徐远桥' && examSubject === 'CET6') {
        document.getElementById('total-score').textContent = '577';
    } else {
        // 其他示例数据
        const scores = {
            '张三': '425',
            '李四': '398'
        };
        document.getElementById('total-score').textContent = scores[name] || '425';
    }
    
    // 滚动到页面顶部
    window.scrollTo(0, 0);
}

// 返回查询界面
function backToQuery() {
    document.getElementById('result-section').style.display = 'none';
    document.getElementById('login-section').style.display = 'block';
    
    // 滚动到页面顶部
    window.scrollTo(0, 0);
}

// 显示加载状态
function showLoading() {
    const queryBtn = document.querySelector('.query-btn');
    queryBtn.textContent = '查询中...';
    queryBtn.disabled = true;
    queryBtn.style.backgroundColor = '#ccc';
}

// 隐藏加载状态
function hideLoading() {
    const queryBtn = document.querySelector('.query-btn');
    queryBtn.textContent = '查询';
    queryBtn.disabled = false;
    queryBtn.style.backgroundColor = '#1976d2';
}

// 添加一些示例数据用于演示
function addDemoData() {
    console.log('示例数据：');
    console.log('CET6 2024年6月 - 张三 123456789012345');
    console.log('CET6 2024年6月 - 李四 123456789012346');
    console.log('CET6 2024年6月 - 徐远桥 42108120050212063X');
    console.log('CET4 2024年6月 - 赵六 123456789012348');
}

// 导航功能
document.addEventListener('DOMContentLoaded', function() {
    // 搜索图标点击事件
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            alert('搜索功能开发中...');
        });
    }
    
    // 菜单图标点击事件
    const menuIcon = document.querySelector('.menu-icon');
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            alert('菜单功能开发中...');
        });
    }
    
    // 底部导航事件
    const bottomNavItems = document.querySelectorAll('.bottom-nav .nav-item');
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const icon = this.querySelector('.nav-icon');
            if (icon.textContent === '←') {
                if (document.getElementById('result-section').style.display !== 'none') {
                    backToQuery();
                } else {
                    alert('返回功能');
                }
            } else if (icon.textContent === '🏠') {
                location.reload();
            } else {
                alert('功能开发中...');
            }
        });
    });
    
    // 刷新图标点击事件
    const refreshIcon = document.querySelector('.refresh-icon');
    if (refreshIcon) {
        refreshIcon.addEventListener('click', function() {
            location.reload();
        });
    }
});

// 表单验证
function validateForm() {
    const examSubject = document.getElementById('exam-subject').value;
    const name = document.getElementById('name').value.trim();
    const idNumber = document.getElementById('id-number').value.trim();
    
    if (!examSubject) {
        alert('请选择考试科目');
        return false;
    }
    
    if (!name) {
        alert('请输入姓名');
        return false;
    }
    
    if (!idNumber) {
        alert('请输入证件号码');
        return false;
    }
    
    // 验证证件号码格式（身份证号或护照号）
    if (idNumber.length !== 18 && idNumber.length !== 9) {
        alert('请输入正确的证件号码格式（身份证号18位或护照号9位）');
        return false;
    }
    
    return true;
}

// 自动填充示例数据（用于演示）
function fillDemoData() {
    document.getElementById('name').value = '徐远桥';
    document.getElementById('id-number').value = '42108120050212063X';
    document.getElementById('exam-subject').value = 'CET6';
}

// 成绩数据
const scoreData = {
    '2025年下半年': {
        school: '上海大学',
        totalScore: '577',
        oralLevel: '优秀',
        writtenTotal: '577',
        listening: '202',
        reading: '208',
        writing: '167',
        oralScore: '优秀',
        reportNumber: '242131019003036',
        writtenTicket: '310192242100209',
        oralTicket: 'F24331019110236'
    },
    '2025年上半年': {
        school: '上海大学',
        totalScore: '534',
        oralLevel: '--',
        writtenTotal: '534',
        listening: '185',
        reading: '195',
        writing: '154',
        oralScore: '--',
        reportNumber: '241131019003035',
        writtenTicket: '310192241100208',
        oralTicket: '--'
    }
};

// 初始化成绩切换功能
function initScoreSwitcher() {
    const periodToggle = document.getElementById('period-toggle');
    const periodDropdown = document.getElementById('period-dropdown');
    const periodOptions = document.querySelectorAll('.period-option');
    
    if (periodToggle && periodDropdown) {
        // 点击倒三角图标显示/隐藏下拉菜单
        periodToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            periodDropdown.classList.toggle('show');
        });
        
        // 点击其他地方隐藏下拉菜单
        document.addEventListener('click', function() {
            periodDropdown.classList.remove('show');
        });
        
        // 阻止下拉菜单内部点击事件冒泡
        periodDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
        
        // 选择成绩时期
        periodOptions.forEach(option => {
            option.addEventListener('click', function() {
                const period = this.getAttribute('data-period');
                switchScorePeriod(period);
                
                // 更新选中状态
                periodOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                // 隐藏下拉菜单
                periodDropdown.classList.remove('show');
            });
        });
        
        // 默认显示2025年下半年成绩
        switchScorePeriod('2025年下半年');
        periodOptions[0].classList.add('active');
        
        // 初始化详情按钮点击事件
        updateDetailButton('2025年下半年');
    }
}

// 切换成绩时期
function switchScorePeriod(period) {
    const currentPeriodElement = document.getElementById('current-period');
    const scoreDetailsElement = document.getElementById('score-details');
    
    if (currentPeriodElement && scoreDetailsElement) {
        // 更新时期显示
        currentPeriodElement.textContent = period;
        
        // 获取对应时期的成绩数据
        const scoreData = getScoreData(period);
        
        // 更新成绩详情
        scoreDetailsElement.innerHTML = `
            <div class="detail-row">
                <span class="label">学校</span>
                <span class="value">${scoreData.school}</span>
            </div>
            <div class="detail-row">
                <span class="label">笔试总分</span>
                <span class="value" id="total-score">${scoreData.totalScore}</span>
            </div>
            <div class="detail-row">
                <span class="label">口试等级</span>
                <span class="value">${scoreData.oralLevel}</span>
            </div>
        `;
        
        // 更新总分显示
        const totalScoreElement = document.getElementById('total-score');
        if (totalScoreElement) {
            totalScoreElement.textContent = scoreData.totalScore;
        }
        
        // 更新查看详情按钮的点击事件
        updateDetailButton(period);
    }
}

// 获取指定时期的成绩数据
function getScoreData(period) {
    return scoreData[period] || {
        school: '--',
        totalScore: '--',
        oralLevel: '--'
    };
}

// 更新查看详情按钮的点击事件
function updateDetailButton(period) {
    const detailButton = document.querySelector('.btn-outline');
    if (detailButton) {
        // 移除之前的事件监听器
        detailButton.replaceWith(detailButton.cloneNode(true));
        
        // 重新获取按钮并添加新的事件监听器
        const newDetailButton = document.querySelector('.btn-outline');
        newDetailButton.addEventListener('click', function() {
            window.location.href = `score-detail.html?period=${encodeURIComponent(period)}`;
        });
    }
} 