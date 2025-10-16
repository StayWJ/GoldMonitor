export interface GoldPriceData {
    price: string,
    change: string,
    changePercent: string,
}

/**
 * 获取黄金价格数据
 */
export async function fetchGoldPrice(): Promise<GoldPriceData> {
    const url =
        'https://ms.jr.jd.com/gw2/generic/CreatorSer/newh5/m/getFirstRelatedProductInfo?reqData=%7B%22circleId%22%3A%2213245%22%2C%22invokeSource%22%3A5%2C%22productId%22%3A%2221001001000001%22%7D';
    const response = await fetch(url, {
        headers: {
            'Referer': 'https://m.jdjygold.com/',
            'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
    });
    const json = await response.json();
    const data = json?.resultData?.data;
    if (!data) throw new Error('金价数据获取失败');

    // 价格
    const price = data.minimumPriceValue;
    // 涨跌幅（如+1.37%）
    const changePercent = data.rateValue as string;
    // 涨跌金额（如+13.14）
    const change = data.dayFluctuateNum as string;

    return {
        price,
        change,
        changePercent
    };
}
