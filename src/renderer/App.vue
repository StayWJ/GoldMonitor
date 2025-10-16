<template>
    <div class="gold-monitor">
        <div class="price-container">
            <div class="current-price">
                <span class="price-value">{{ goldData.price }}</span>
            </div>
            <div class="change-info" :class="changeClass">
                <span class="change-amount">{{ goldData.change }}</span>
                <span class="change-percent">({{ goldData.changePercent }})</span>
            </div>
            <div class="time-display">更新：{{ currentTime }}</div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { fetchGoldPrice } from '../api/gold'

interface GoldData {
    price: string
    change: string
    changePercent: string
}

const goldData = ref<GoldData>({
    price: "0",
    change: "+0.00",
    changePercent: "+0.00%"
})

const currentTime = ref<string>("")

let intervalId: number | null = null

// 更新时间
const updateTime = () => {
    const now = new Date()
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const seconds = String(now.getSeconds()).padStart(2, '0')
    currentTime.value = `${hours}:${minutes}:${seconds}`
}

// 计算涨跌样式
const changeClass = computed(() => {
    return goldData.value.change.includes("+") ? 'negative' : 'positive'
})

// 更新金价数据
const updatePrice = async () => {
    try {
        const data = await fetchGoldPrice()
        goldData.value = data
        updateTime()
    } catch (error) {
        console.error('获取金价失败:', error)
    }
}

onMounted(() => {
    // 首次加载数据
    updatePrice()

    // 每秒更新一次数据
    intervalId = window.setInterval(updatePrice, 1000)
})

onUnmounted(() => {
    if (intervalId !== null) {
        clearInterval(intervalId)
    }
})
</script>

<style scoped>
.gold-monitor {
    width: 120px;
    height: 80px;
    background: rgba(30, 30, 30, 0.7);
    border-radius: 8px;
    padding: 8px 12px;
    color: #fff;
    font-family: 'Microsoft YaHei', 'Arial', sans-serif;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0);
    -webkit-app-region: drag;
    user-select: none;
    cursor: move;
    backdrop-filter: blur(10px);
}

.time-display {
    font-size: 12px;
    color: #888;
    margin-bottom: 4px;
    text-align: center;
    font-family: 'Consolas', 'Monaco', monospace;
}

.price-container {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.current-price {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 4px;
}

.price-value {
    font-size: 20px;
    font-weight: bold;
    color: #ffd700;
}

.price-unit {
    font-size: 12px;
    color: #999;
}

.change-info {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 4px;
    font-size: 12px;
}

.change-info.positive {
    color: #4ade80;
}

.change-info.negative {
    color: #f87171;
}

.change-amount {
    font-weight: 600;
}

.change-percent {
    font-size: 11px;
    opacity: 0.9;
}
</style>
