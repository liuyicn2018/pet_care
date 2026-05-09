const services = [
  {
    icon: "澡",
    title: "温和洗澡",
    text: "按毛发和皮肤状态选择洗剂，耳眼口鼻避水处理，洗后充分冲净。",
  },
  {
    icon: "梳",
    title: "开结梳毛",
    text: "针对换毛期、长毛犬猫和轻度打结，分区梳理，减少拉扯不适。",
  },
  {
    icon: "剪",
    title: "造型修剪",
    text: "圆脸、泰迪装、清爽短修和局部精修，到店沟通后再开始操作。",
  },
  {
    icon: "检",
    title: "基础观察",
    text: "洗护中留意皮肤、耳道、指甲和脚垫情况，异常会及时提醒主人。",
  },
];

const gallery = [
  {
    src: "/assets/images/grooming-space-reception.png",
    alt: "高端宠物店接待与等候区",
    caption: "接待等候区",
  },
  {
    src: "/assets/images/grooming-space-spa.png",
    alt: "高端宠物店独立洗护护理区",
    caption: "独立洗护区",
  },
  {
    src: "/assets/images/grooming-space-styling.png",
    alt: "高端宠物店美容修剪工作区",
    caption: "美容修剪区",
  },
  {
    src: "/assets/images/grooming-space-rest.png",
    alt: "高端宠物店烘干消毒与安静休息区",
    caption: "消毒休息区",
  },
];

const packages = [
  {
    name: "轻松洗护",
    price: "¥88",
    featured: false,
    items: ["基础洗澡吹干", "耳道清洁", "脚底毛修剪", "指甲修剪"],
  },
  {
    name: "精致全套",
    price: "¥168",
    featured: true,
    items: ["轻松洗护全部项目", "全身造型修剪", "毛发柔顺护理", "洗后状态反馈"],
  },
  {
    name: "敏感肌护理",
    price: "¥138",
    featured: false,
    items: ["低刺激洗剂", "低温慢吹", "皮肤状态记录", "单独安静等待位"],
  },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="暖爪宠物洗护店首页">
            <span className="logo">爪</span>
            <span>暖爪宠物洗护店</span>
          </a>
          <nav className="nav-links" aria-label="主导航">
            <a href="#services">洗护服务</a>
            <a href="#packages">套餐价格</a>
            <a href="/reviews">客户评价</a>
            <a href="#booking">预约到店</a>
          </nav>
          <a className="nav-button" href="#booking">
            立即预约
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <div>
              <div className="eyebrow">一宠一浴巾 · 低压吹水 · 可视化护理</div>
              <h1>让毛孩子干净、舒服、漂亮地回家</h1>
              <p>
                暖爪提供猫狗洗澡、造型修剪、皮毛护理和基础健康观察。预约制接待，不赶场，用温柔手法照顾每一只小客人。
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#booking">
                  预约洗护
                </a>
                <a className="secondary-button" href="#packages">
                  查看套餐
                </a>
              </div>
              <div className="stats" aria-label="门店数据">
                <div className="stat">
                  <strong>4.9</strong>
                  <span>顾客评分</span>
                </div>
                <div className="stat">
                  <strong>45min</strong>
                  <span>小型犬快洗</span>
                </div>
                <div className="stat">
                  <strong>1v1</strong>
                  <span>专属洗护师</span>
                </div>
              </div>
            </div>

            <aside className="notice" aria-label="今日门店提示">
              <h2>今日可约</h2>
              <div className="notice-row">
                <span className="notice-icon">浴</span>
                <div>
                  <strong>基础洗护</strong>
                  <span>14:00、16:30、19:00 仍有空位</span>
                </div>
              </div>
              <div className="notice-row">
                <span className="notice-icon">剪</span>
                <div>
                  <strong>造型精修</strong>
                  <span>建议提前 1 天预约，留足沟通时间</span>
                </div>
              </div>
              <div className="notice-row">
                <span className="notice-icon">护</span>
                <div>
                  <strong>敏感肌护理</strong>
                  <span>到店先做皮肤状态确认，再选择用品</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div className="section-title">
              <h2>洗护服务</h2>
              <p>从进店安抚到洗后检查，每一步都有明确流程，减少应激，也让主人放心。</p>
            </div>
            <div className="services">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <span className="service-icon">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-band">
          <div className="container">
            <div className="section-title">
              <h2>明亮干净的洗护空间</h2>
              <p>独立洗护台、消毒工具柜和分区等待位，猫狗错峰安排，降低互相干扰。</p>
            </div>
            <div className="gallery" aria-label="洗护空间店内环境轮播图">
              <div className="gallery-track">
                {gallery.map((slide) => (
                  <figure className="gallery-slide" key={slide.src}>
                    <img src={slide.src} alt={slide.alt} />
                    <figcaption>{slide.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="gallery-dots" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </section>

        <section id="packages">
          <div className="container">
            <div className="section-title">
              <h2>套餐价格</h2>
              <p>价格会根据体型、毛量、打结程度微调，到店前可先发送照片做预估。</p>
            </div>
            <div className="packages">
              {packages.map((item) => (
                <article className={item.featured ? "package featured" : "package"} key={item.name}>
                  {item.featured ? <span className="tag">推荐</span> : null}
                  <h3>{item.name}</h3>
                  <div className="price">
                    {item.price} <small>起</small>
                  </div>
                  <ul>
                    {item.items.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className={item.featured ? "primary-button" : "secondary-button"} href="#booking">
                    选择套餐
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="booking-band">
          <div className="container booking">
            <div>
              <h2>预约到店</h2>
              <p>
                提交后店员会在营业时间内联系确认。若宠物有咬人、严重应激、皮肤病史或近期手术，请提前备注。
              </p>
              <div className="hours" aria-label="营业时间">
                <div>
                  <span>周一至周五</span>
                  <strong>10:00 - 20:30</strong>
                </div>
                <div>
                  <span>周六至周日</span>
                  <strong>09:30 - 21:00</strong>
                </div>
                <div>
                  <span>门店地址</span>
                  <strong>深圳市罗湖区人民南路3012号天安国际大厦101</strong>
                </div>
              </div>
              <div
                className="store-map"
                role="img"
                aria-label="门店位于深圳市罗湖区人民南路3012号天安国际大厦101的可爱风格地图"
              >
                <img
                  src="/assets/images/store-map-cute.png"
                  alt="深圳市罗湖区人民南路3012号天安国际大厦101门店位置可爱清新地图"
                />
                <div className="map-card">
                  <strong>暖爪宠物洗护店 · 101</strong>
                  <span>深圳市罗湖区人民南路3012号天安国际大厦101</span>
                </div>
              </div>
            </div>
            <form>
              <label>
                主人姓名
                <input type="text" placeholder="例如：李女士" />
              </label>
              <label>
                联系电话
                <input type="tel" placeholder="请输入手机号" />
              </label>
              <label>
                宠物类型
                <select defaultValue="小型犬">
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他</option>
                </select>
              </label>
              <label>
                预约套餐
                <select defaultValue="轻松洗护">
                  <option>轻松洗护</option>
                  <option>精致全套</option>
                  <option>敏感肌护理</option>
                  <option>先到店咨询</option>
                </select>
              </label>
              <label className="wide">
                备注
                <textarea placeholder="宠物名字、年龄、体重、是否怕吹风或有特殊护理需求" />
              </label>
              <button className="primary-button wide" type="button">
                提交预约
              </button>
              <p className="form-note wide">页面为静态演示，提交按钮不会发送真实信息。</p>
            </form>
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
