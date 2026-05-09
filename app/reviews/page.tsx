const reviews = [
  {
    name: "林女士",
    pet: "布偶猫 · 奶盖",
    rating: 5,
    date: "2026.04.28",
    text: "第一次带猫咪来洗护，店员先让它适应环境，没有直接开吹风。回家后毛很蓬松，也没有明显应激。",
    service: "敏感肌护理",
  },
  {
    name: "陈先生",
    pet: "柯基 · 土豆",
    rating: 4,
    date: "2026.04.20",
    text: "洗得很干净，脚底毛和指甲修得细。结束后还提醒耳朵有点红，让我们回去观察，感觉很负责。",
    service: "轻松洗护",
  },
  {
    name: "周女士",
    pet: "泰迪 · 可可",
    rating: 5,
    date: "2026.04.12",
    text: "造型沟通得很细，会确认想要的长度和脸型。剪完比照片还可爱，整体没有推销压力。",
    service: "精致全套",
  },
  {
    name: "许先生",
    pet: "金毛 · 阿布",
    rating: 4,
    date: "2026.03.30",
    text: "大型犬洗护时间比较久，但过程透明，店里也干净。希望周末晚一点的档期可以再多一些。",
    service: "基础洗护",
  },
  {
    name: "何女士",
    pet: "英短 · 豆包",
    rating: 4,
    date: "2026.03.18",
    text: "猫咪胆子小，工作人员一直轻声安抚。洗后会发照片和状态反馈，这点很安心。",
    service: "敏感肌护理",
  },
  {
    name: "马先生",
    pet: "比熊 · 雪球",
    rating: 5,
    date: "2026.03.06",
    text: "白色毛洗完很亮，泪痕位置也清理得细致。预约制不用排很久，体验比之前去过的店舒服。",
    service: "精致全套",
  },
];

const ratingRows = [
  { label: "5 星", value: 86 },
  { label: "4 星", value: 12 },
  { label: "3 星", value: 2 },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="stars" aria-label={`${count} 星评分`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span className={index < count ? "star filled" : "star"} key={index}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="返回暖爪宠物洗护店首页">
            <span className="logo">爪</span>
            <span>暖爪宠物洗护店</span>
          </a>
          <nav className="nav-links" aria-label="客户评价页导航">
            <a href="/#services">洗护服务</a>
            <a href="/#packages">套餐价格</a>
            <a href="/reviews">客户评价</a>
            <a href="/#booking">预约到店</a>
          </nav>
          <a className="nav-button" href="/#booking">
            立即预约
          </a>
        </div>
      </header>

      <main className="reviews-page">
        <section className="reviews-hero">
          <div className="container reviews-hero-inner">
            <div>
              <div className="eyebrow">真实反馈 · 洗护记录 · 持续回访</div>
              <h1>客户评价</h1>
              <p>看看猫狗主人们怎么评价暖爪的洗护体验、服务细节和到店感受。</p>
            </div>
            <aside className="rating-summary" aria-label="客户综合评分">
              <strong>4.9</strong>
              <Stars count={5} />
              <span>来自 268 条到店评价</span>
            </aside>
          </div>
        </section>

        <section>
          <div className="container reviews-layout">
            <aside className="rating-panel" aria-label="评分分布">
              <h2>评分概览</h2>
              <p>多数评价来自洗护完成后的到店反馈和回访记录。</p>
              <div className="rating-bars">
                {ratingRows.map((row) => (
                  <div className="rating-row" key={row.label}>
                    <span>{row.label}</span>
                    <div className="bar">
                      <i style={{ width: `${row.value}%` }} />
                    </div>
                    <strong>{row.value}%</strong>
                  </div>
                ))}
              </div>
              <a className="primary-button" href="/#booking">
                预约体验
              </a>
            </aside>

            <div className="review-list">
              {reviews.map((review) => (
                <article className="review-card" key={`${review.name}-${review.pet}`}>
                  <div className="review-head">
                    <div>
                      <h2>{review.name}</h2>
                      <span>{review.pet}</span>
                    </div>
                    <Stars count={review.rating} />
                  </div>
                  <p>{review.text}</p>
                  <div className="review-meta">
                    <span>{review.service}</span>
                    <time>{review.date}</time>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 暖爪宠物洗护店</span>
          <span>地址：深圳市罗湖区人民南路3012号天安国际大厦101 · 微信：warm-paws</span>
        </div>
      </footer>
    </>
  );
}
