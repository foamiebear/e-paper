<template>
    <div>
        <!-- 全局提示效果测试：四种类型 -->
        <div class="btns">
            <button class="t-btn" @click="$toast('消息提醒', 'info')">
                消息提醒
            </button>
            <button class="t-btn" @click="$toast('橙色警告提示', 'warning')">
                警告提示
            </button>
            <button class="t-btn" @click="$toast('操作成功提示', 'success')">
                成功提示
            </button>
            <button class="t-btn" @click="$toast('红色错误提示', 'error')">
                错误提示
            </button>
        </div>
        <div class="box" v-for="i in 30" :key="i">
            {{ i }}
        </div>
    </div>
</template>

<script>
export default {
    name: 'homePage',
}
</script>
<style lang="scss" scoped>
// toast 四类型触发按钮：拟物小钮
.btns {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    padding: 20px 0;
}

.t-btn {
    padding: 8px 16px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(145deg, var(--skin-btn-a), var(--skin-btn-b));
    box-shadow: 3px 3px 8px var(--skin-lo), -3px -3px 8px var(--skin-hi);
    color: var(--skin-ink-2);
    font-size: 13px;
    cursor: pointer;
    transition: color 0.2s;

    &:hover {
        color: var(--skin-accent);
    }

    &:active {
        box-shadow: inset 2px 2px 5px var(--skin-lo),
            inset -2px -2px 5px var(--skin-hi);
    }

    &:focus-visible {
        outline: 2px solid var(--skin-accent);
        outline-offset: 2px;
    }
}

.box {
    height: 100px;
    text-align: center;
    line-height: 100px;
    margin-bottom: 20px;
    background: #defdef;

    &:last-child {
        margin-bottom: 0;
    }
}
</style>
