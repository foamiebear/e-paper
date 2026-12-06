<template>
    <div class="m-jumbotron" :class="{ 'z-min': min }">
        <!-- 文案区：站名 + 座右铭 -->
        <div class="u-info">
            <div class="u-title">Brains - 灵感乌托邦</div>
            <div class="u-desc">
                <h1>没有固定的方法，只有固定的思维，一定要多思考、多变通。</h1>
            </div>
        </div>

        <!-- 下滑箭头：循环坠落动画引导阅读 -->
        <div class="u-arrow">
            <svg
                width="39"
                height="16"
                viewBox="0 0 39 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M2 2L19.5 14L37 2"
                    stroke="#fff"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </div>

        <!-- 底部波浪：与页面底色无缝衔接 -->
        <section class="u-waves">
            <svg
                class="u-wave"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 24 150 28"
                preserveAspectRatio="none"
                shape-rendering="auto"
            >
                <defs>
                    <path
                        id="gentle-wave"
                        d="M -160 44 c 30 0 58 -18 88 -18 s 58 18 88 18 s 58 -18 88 -18 s 58 18 88 18 v 44 h -352 Z"
                    />
                </defs>
                <g class="u-parallax">
                    <use xlink:href="#gentle-wave" x="48" y="0" />
                    <use xlink:href="#gentle-wave" x="48" y="3" />
                    <use xlink:href="#gentle-wave" x="48" y="5" />
                    <use xlink:href="#gentle-wave" x="48" y="7" />
                </g>
            </svg>
        </section>
    </div>
</template>

<script>
export default {
    name: 'Jumbotron',
    // z-min：非首页时的紧凑巨幕
    props: {
        min: { type: Boolean, default: false },
    },
}
</script>

<style lang="scss" scoped>
.m-jumbotron {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 15rem;
    margin: 0 auto;
    // 必应每日一图铺底
    background: url(https://api.fuuuy.cn/bing) center / cover;

    // 颗粒遮罩：压住高亮图片，保证文字可读
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: url('data:image/png; base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAKUlEQVQImU3IMREAIAgAwJfNkQCEsH8cijjpMf6vnXlQaIiJFx+omEBfmqIEZLe2jzcAAAAASUVORK5CYII=');
    }

    // 紧凑态
    &.z-min {
        width: 82.5rem;
        height: 25rem;
    }

    .u-info {
        position: absolute;
        line-height: 2;
    }

    .u-title {
        font-size: 2rem;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.9);
        text-align: center;
        text-shadow: 0 0.1875rem 0.3125rem #1c1f21;
        letter-spacing: 0.5rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .u-desc {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 1rem;
        color: #f3f3f3;
        font-size: 1rem;
        text-align: center;
        text-shadow: 0 0.1875rem 0.3125rem #1c1f21;
    }

    .u-arrow {
        position: absolute;
        left: 50%;
        bottom: 20%;
        width: 40px;
        height: 40px;
        margin-left: -20px;
        margin-top: 1.5rem;
        cursor: pointer;

        svg {
            transform: translateX(-50%);
            transform-origin: center bottom;
            animation: jumbo-down 4s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
        }
    }

    .u-waves {
        position: absolute;
        left: 0;
        bottom: -5px;
        width: 100%;

        .u-wave {
            width: 100%;
            height: 6rem;

            // 四层波浪错峰漂移，颜色随皮肤底色
            .u-parallax > use {
                animation: jumbo-wave 25s cubic-bezier(0.55, 0.5, 0.45, 0.5)
                    infinite;

                &:nth-child(1) {
                    animation-delay: -2s;
                    animation-duration: 7s;
                    fill: var(--skin-page);
                    opacity: 0.9;
                }

                &:nth-child(2) {
                    animation-delay: -3s;
                    animation-duration: 10s;
                    fill: var(--skin-page);
                    opacity: 0.8;
                }

                &:nth-child(3) {
                    animation-delay: -4s;
                    animation-duration: 13s;
                    fill: var(--skin-page);
                    opacity: 0.9;
                }

                &:nth-child(4) {
                    animation-delay: -5s;
                    animation-duration: 20s;
                    fill: var(--skin-page);
                }
            }
        }
    }

    @media (max-width: 768px) {
        &.z-min {
            width: 100%;
            height: 15rem;
        }

        .u-title {
            font-size: 1.2rem;
        }

        .u-waves .u-wave {
            height: 3rem;
        }
    }
}

// 箭头坠落：压扁-拉高-回弹的循环
@keyframes jumbo-down {
    0% {
        transform: scale(1, 1) translateY(0);
    }

    10% {
        transform: scale(1.1, 0.9) translateY(0);
    }

    30% {
        transform: scale(0.9, 1.1) translateY(-30px);
    }

    50% {
        transform: scale(1.05, 0.95) translateY(0);
    }

    57% {
        transform: scale(1, 1) translateY(-7px);
    }

    64%,
    100% {
        transform: scale(1, 1) translateY(0);
    }
}

// 波浪横向漂移
@keyframes jumbo-wave {
    0% {
        transform: translate3d(-90px, 0, 0);
    }

    to {
        transform: translate3d(85px, 0, 0);
    }
}
</style>
