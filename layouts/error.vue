<template>
    <div class="m-error">
        <div class="w-page">
            <!-- 视觉锤：巨型衬线码 + 斜盖印章 -->
            <div class="w-mark">
                <p class="u-num" aria-hidden="true">{{ code }}</p>
                <span class="u-stamp">{{ stamp }}</span>
            </div>

            <p class="u-desc">{{ desc }}</p>

            <button class="u-link" @click="goHome">回到首页</button>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Error',
    props: {
        error: {
            type: Object,
            default: null,
        },
    },
    head() {
        return { title: this.is404 ? '页面未找到' : '服务出错了' }
    },
    computed: {
        code() {
            return (this.error && this.error.statusCode) || 404
        },
        is404() {
            return this.code === 404
        },
        stamp() {
            return this.is404 ? '未找到' : '出错了'
        },
        desc() {
            return this.is404
                ? '这一页被撕走了，翻遍整份电子纸也没找到。'
                : '排版车间出了点故障，请稍后再试。'
        },
    },
    methods: {
        goHome() {
            this.$router.replace('/')
        },
    },
}
</script>

<style lang="scss" scoped>
// 404 模块：填满 main 并水平上下居中
.m-error {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100%;
    padding: 32px;
    box-sizing: border-box;
}

.w-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

// 巨型衬线码：撑起版面的墨色主体
.w-mark {
    position: relative;
    display: inline-block;
    animation: m-error-rise 0.45s cubic-bezier(0.25, 0.8, 0.25, 1) both;
}

.u-num {
    margin: 0;
    font-family: 'Times New Roman', Georgia, 'Songti SC', SimSun, serif;
    font-size: clamp(120px, 26vw, 200px);
    font-weight: 700;
    line-height: 0.9;
    letter-spacing: -0.01em;
    color: var(--skin-ink);
    user-select: none;
}

// 印章：双层框 + 斜角，全页唯一强调色
.u-stamp {
    position: absolute;
    right: -0.18em;
    bottom: 0.05em;
    padding: 8px 13px 8px 16px;
    border: 2px solid var(--skin-accent);
    border-radius: 4px;
    color: var(--skin-accent);
    font-family: 'Songti SC', SimSun, serif;
    font-size: clamp(14px, 2.4vw, 18px);
    font-weight: 700;
    letter-spacing: 0.3em;
    white-space: nowrap;
    transform: rotate(-8deg);
    opacity: 0.92;
    animation: m-stamp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both;

    // 内圈细框：橡皮章双环质感
    &::after {
        content: '';
        position: absolute;
        inset: 3px;
        border: 1px solid currentColor;
        border-radius: 2px;
    }
}

@keyframes m-error-rise {
    from {
        opacity: 0;
        transform: translateY(14px);
    }
}

@keyframes m-stamp {
    from {
        opacity: 0;
        transform: rotate(-8deg) scale(1.8);
    }
}

.u-desc {
    margin: 34px 0 0;
    font-family: 'Times New Roman', Georgia, 'Songti SC', SimSun, serif;
    font-size: 16px;
    letter-spacing: 0.04em;
    color: var(--skin-ink-2);
}

// 编辑风下划线链接：安静收尾
.u-link {
    margin-top: 18px;
    padding: 0;
    border: none;
    background: none;
    font-family: 'Times New Roman', Georgia, 'Songti SC', SimSun, serif;
    font-size: 14.5px;
    letter-spacing: 0.06em;
    color: var(--skin-accent);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 5px;
    cursor: pointer;
    transition: color 0.2s, text-decoration-thickness 0.2s;

    &:hover {
        color: var(--skin-ink);
        text-decoration-thickness: 2px;
    }

    &:focus-visible {
        outline: 2px solid var(--skin-accent);
        outline-offset: 4px;
        border-radius: 2px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .w-mark,
    .u-stamp {
        animation: none;
    }
}
</style>
