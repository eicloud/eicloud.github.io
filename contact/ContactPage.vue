<template>
  <JZRCLayout>
    <main class="contact-page-main">
      <!-- ==================== Hero ==================== -->
      <section class="hero">
        <div class="wrap">
          <div style="flex: 1">
            <span class="eyebrow reveal">联系我们</span>
            <h1 class="reveal d1">让我们开始<br><em>一次对话</em></h1>
            <p class="lead reveal d2">
              无论是产品咨询、商务合作还是技术支持,我们的团队都会在 1 个工作日内回复你。
              告诉我们你的想法,剩下的交给我们。
            </p>
          </div>

          <div class="wechat-qrcode-container">
            <img src="./wechat-qrcode-zj.png" alt="微信二维码">
            <span class="hint">请加微信获取资料</span>
          </div>
        </div>
      </section>

      <!-- ==================== 联系信息卡片 ==================== -->
      <section class="section-tight">
        <div class="wrap">
          <div class="cards">

            <article class="card reveal">
              <div class="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                    stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3>销售咨询</h3>
              <div class="value"><a :href="`tel:${mobile}`">{{ mobile }}</a></div>
              <p class="hint">工作日 9:00 – 18:00 有人接听</p>
            </article>

            <article class="card reveal d1">
              <div class="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                    stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 6-10 7L2 6"/>
                </svg>
              </div>
              <h3>电子邮箱</h3>
              <div class="value"><a :href="`mailto:${mail}`">{{ mail }}</a></div>
              <p class="hint">商务合作请发送至 {{ mail }}</p>
            </article>

            <article class="card reveal d2">
              <div class="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                    stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>主营业务</h3>
              <div class="value">软件开发</div>
              <p class="hint">小程序、App、官网建设、信息系统、极智云SaaS</p>
            </article>

            <article class="card reveal d3">
              <div class="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                    stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="9"/>
                  <polyline points="12 7 12 12 15.5 14"/>
                </svg>
              </div>
              <h3>工作时间</h3>
              <div class="value">周一至周五</div>
              <p class="hint">09:00 – 18:00(法定节假日除外)</p>
            </article>

          </div>
        </div>
      </section>

      <!-- ==================== 表单 + 侧栏 ==================== -->
      <section class="section" id="contact-form">
        <div class="wrap">
          <div class="contact-layout">

            <!-- 表单 -->
            <!-- <div class="panel reveal">
              <div class="panel-head">
                <h2 class="panel-title">给我们留言</h2>
                <p class="panel-sub">填写下面的表单,我们会在 1 个工作日内与你联系。</p>
              </div>

              <form id="contactForm" novalidate>
                <div class="form-row">
                  <div class="field">
                    <label for="name">姓名<span class="req">*</span></label>
                    <input id="name" name="name" type="text" placeholder="请输入你的姓名" required autocomplete="name">
                  </div>
                  <div class="field">
                    <label for="email">邮箱<span class="req">*</span></label>
                    <input id="email" name="email" type="email" placeholder="you@company.com" required autocomplete="email">
                  </div>
                </div>

                <div class="form-row">
                  <div class="field">
                    <label for="phone">电话</label>
                    <input id="phone" name="phone" type="tel" placeholder="选填,方便我们回电" autocomplete="tel">
                  </div>
                  <div class="field">
                    <label for="topic">咨询类型</label>
                    <select id="topic" name="topic">
                      <option value="product">产品咨询</option>
                      <option value="business">商务合作</option>
                      <option value="support">技术支持</option>
                      <option value="media">媒体与市场</option>
                      <option value="other">其他</option>
                    </select>
                  </div>
                </div>

                <div class="field">
                  <label for="message">留言内容<span class="req">*</span></label>
                  <textarea id="message" name="message" placeholder="简单描述你的需求、项目背景或希望解决的问题……" required></textarea>
                </div>

                <label class="checkbox">
                  <input type="checkbox" name="agree" required>
                  <span>我已阅读并同意<a href="#">《隐私政策》</a>,允许 NovaTech 通过上述方式与我联系。</span>
                </label>

                <div class="form-actions">
                  <button class="btn" type="submit">
                    发送消息
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </button>
                  <span class="form-note">通常在 1 个工作日内回复</span>
                </div>

                <div class="success" id="formSuccess" role="status" aria-live="polite">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
                      stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  消息已发送,感谢你的联系!我们会尽快回复。
                </div>
              </form>
            </div> -->
            <div class="panel reveal">
              <iframe class="contact-form-iframe" ref="contaceFormIframeRef"
                src="https://cloud.eintelli.cn/public/form/1609033896654016512/submit?titleShow=false&borderShow=false&submitBtnText=提交留言&declarationShow=false" 
              />
            </div>

            <!-- 侧栏 -->
            <aside class="side-card reveal d2">
              <h3>需要更快的响应?</h3>
              <p>如果事情比较紧急,可以直接拨打我们的服务热线,或者通过企业微信联系我们。</p>

              <ul class="side-list">
                <li>
                  <span class="ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
                        stroke-linecap="round" stroke-linejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </span>
                  <div>
                    <div class="k">7×24 技术支持</div>
                    <div class="v"><a :href="`tel:${mobile}`">{{ mobile }}</a></div>
                  </div>
                </li>
                <li>
                  <span class="ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
                        stroke-linecap="round" stroke-linejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="m22 6-10 7L2 6"/>
                    </svg>
                  </span>
                  <div>
                    <div class="k">技术支持邮箱</div>
                    <div class="v"><a :href="`mailto:${mail}`">{{ mail }}</a></div>
                  </div>
                </li>
                <li>
                  <span class="ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
                        stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="9"/>
                      <polyline points="12 7 12 12 15.5 14"/>
                    </svg>
                  </span>
                  <div>
                    <div class="k">平均响应时间</div>
                    <div class="v">4 小时以内</div>
                  </div>
                </li>
              </ul>

              <div class="side-divider"></div>

              <div class="k" style="font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:#7f92b0;font-weight:700;margin-bottom:12px;">关注我们</div>
              <div class="socials">
                <a href="#" aria-label="微信">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.2 3C5.2 3 2 5.7 2 9c0 1.9 1 3.6 2.7 4.7l-.7 2.1 2.4-1.2c.8.2 1.5.4 2.8.4h.4a5.6 5.6 0 0 1-.2-1.5c0-3.2 3.1-5.8 6.9-5.8h.6C16.2 5 12.9 3 9.2 3Zm-2.6 3.1a.9.9 0 1 1 0 1.9.9.9 0 0 1 0-1.9Zm5.2 0a.9.9 0 1 1 0 1.9.9.9 0 0 1 0-1.9Z"/>
                    <path d="M22 13.4c0-2.7-2.7-4.9-5.9-4.9s-5.9 2.2-5.9 4.9 2.7 4.9 5.9 4.9c.7 0 1.4-.1 2-.3l1.9 1-.5-1.7c1.5-.9 2.5-2.3 2.5-3.9Zm-7.9-1.1a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm4 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"/>
                  </svg>
                </a>
                <a href="#" aria-label="微博">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10.3 19.6c-4 0-7.2-1.9-7.2-4.4 0-1.3.8-2.8 2.3-4.2 2-1.8 4.3-2.6 5.2-1.8.4.4.4 1 .1 1.9-.1.4.4.2.4.2 1.8-.8 3.3-.8 3.9 0 .3.5.2 1.1-.1 1.9-.1.3 0 .4.3.5 1 .3 2.1 1 2.1 2.4 0 2-2.9 3.5-7 3.5Zm-.4-7c-2.2.2-3.9 1.6-3.8 3.2s2 2.6 4.2 2.4c2.2-.2 3.9-1.6 3.8-3.2-.1-1.6-2-2.6-4.2-2.4Z"/>
                    <path d="M19.5 12.6a.6.6 0 0 1-.6-.7c.2-1.3-.1-2.4-1-3.2-.9-.8-2.1-1-3.5-.8a.6.6 0 1 1-.2-1.2c1.7-.3 3.3 0 4.5 1.1 1.2 1 1.6 2.5 1.4 4.2a.6.6 0 0 1-.6.6Z"/>
                    <path d="M21.6 14a.6.6 0 0 1-.6-.7c.4-2.4-.2-4.4-1.8-5.8-1.6-1.4-3.8-1.7-6.2-1.2a.6.6 0 1 1-.3-1.2c2.8-.6 5.4-.2 7.4 1.5 2 1.8 2.7 4.2 2.3 7a.6.6 0 0 1-.8.4Z"/>
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C21 8.75 22 10.9 22 14v7h-4v-6.2c0-1.5-.03-3.4-2.1-3.4-2.1 0-2.42 1.6-2.42 3.3V21h-4V9Z"/>
                  </svg>
                </a>
                <a href="#" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2a10 10 0 0 0-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>
                  </svg>
                </a>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>

<!-- <img src="./wechat-qrcode-zj.png" class="img-border"/> -->
  </JZRCLayout>
</template>

<script setup lang="ts">
import { onBeforeMount, onBeforeUnmount, useTemplateRef } from 'vue';
import JZRCLayout from '../components/JZRCLayout.vue';
const mobile = '15928679486';
const mail = 'juncke@163.com';

const contaceFormIframeRef = useTemplateRef('contaceFormIframeRef');
function onWindowMessage(event: MessageEvent) {
  const { type, width, height } = event.data;
  if (type === 'child-window-resize') {
    console.debug('onContactFormFrameResize:', event);
    // 留言表单frame大小改变
    if (contaceFormIframeRef.value && contaceFormIframeRef.value.contentWindow === event.source) {
      contaceFormIframeRef.value.style.height = `${height}px`;
    }
  }
}
onBeforeMount(() => {
  window.addEventListener('message', onWindowMessage);
});
onBeforeUnmount(() => {
  window.removeEventListener('message', onWindowMessage);
});
</script>

<style lang="scss">
.contact-page-main {
  --bg:        #ffffff;
  --bg-soft:   #f6f7fb;
  --ink:       #0b1220;
  --ink-2:     #334155;
  --muted:     #6b7a90;
  --line:      #e5e9f1;
  --brand:     #3b5bfd;
  --brand-dark:#2a43c9;
  --accent:    #00c2a8;
  --radius:    16px;
  --shadow-sm: 0 1px 2px rgba(11,18,32,.05), 0 10px 28px -16px rgba(11,18,32,.22);
  --shadow-lg: 0 30px 70px -30px rgba(11,18,32,.35);

  .wrap {
    width: 100%;
    max-width: 1160px;
    margin-inline: auto;
    padding-inline: 24px;
  }

  /* ============ 按钮 ============ */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 13px 24px;
    border: 0;
    border-radius: 11px;
    background: var(--brand);
    color: #fff;
    font-size: .95rem;
    font-weight: 600;
    letter-spacing: .01em;
    cursor: pointer;
    transition: transform .16s ease, box-shadow .22s ease, background .2s ease;
    box-shadow: 0 12px 26px -12px rgba(59,91,253,.85);
  }
  .btn:hover { background: var(--brand-dark); transform: translateY(-1px); }
  .btn:active { transform: translateY(0); }
  .btn:disabled { opacity: .65; cursor: not-allowed; transform: none; }
  .btn-sm { padding: 9px 18px; font-size: .88rem; border-radius: 9px; }
  .btn svg { width: 17px; height: 17px; }

  /* ============ Hero ============ */
  .hero {
    position: relative;
    overflow: hidden;
    padding: 96px 0 74px;
    background:
      radial-gradient(820px 380px at 12% -12%, rgba(59,91,253,.16), transparent 62%),
      radial-gradient(680px 360px at 88% -6%, rgba(0,194,168,.14), transparent 62%),
      var(--bg-soft);
  }
  .hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(var(--line) 1px, transparent 1px),
      linear-gradient(90deg, var(--line) 1px, transparent 1px);
    background-size: 64px 64px;
    -webkit-mask-image: radial-gradient(ellipse 70% 80% at 50% 0%, #000 10%, transparent 78%);
    mask-image: radial-gradient(ellipse 70% 80% at 50% 0%, #000 10%, transparent 78%);
    opacity: .55;
    pointer-events: none;
  }
  .hero .wrap { 
    position: relative; 
    z-index: 1; 
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .wechat-qrcode-container {
    text-align: center;
    img {
      width: 168px;
      height: 168px;
    }
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px 6px 10px;
    border-radius: 999px;
    border: 1px solid rgba(59,91,253,.22);
    background: rgba(59,91,253,.07);
    color: var(--brand);
    font-size: .8rem;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .eyebrow::before {
    content: "";
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--brand);
    box-shadow: 0 0 0 4px rgba(59,91,253,.16);
  }

  .hero h1 {
    margin-top: 22px;
    font-size: clamp(2.4rem, 5.6vw, 4.1rem);
    line-height: 1.08;
    letter-spacing: -.035em;
    font-weight: 800;
    max-width: 16ch;
  }
  .hero h1 em {
    font-style: normal;
    background: linear-gradient(100deg, var(--brand) 10%, #6f5bfd 45%, var(--accent));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .hero .lead {
    margin-top: 22px;
    max-width: 54ch;
    font-size: clamp(1rem, 1.4vw, 1.1rem);
    color: var(--muted);
  }

  /* ============ 联系信息卡片 ============ */
  .section { padding: 72px 0; }
  .section-tight { padding: 56px 0; }

  .cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }

  .card {
    position: relative;
    padding: 26px 24px 24px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: #fff;
    box-shadow: var(--shadow-sm);
    transition: transform .25s cubic-bezier(.2,.7,.3,1),
                box-shadow .25s ease,
                border-color .25s ease;
  }
  .card::before {
    content: "";
    position: absolute;
    inset: 0 8px auto 8px;
    height: 3px;
    border-radius: var(--radius) var(--radius) 0 0;
    background: linear-gradient(90deg, var(--brand), var(--accent));
    opacity: 0;
    transition: opacity .25s ease;
  }
  .card:hover {
    transform: translateY(-5px);
    border-color: rgba(59,91,253,.35);
    box-shadow: var(--shadow-lg);
  }
  .card:hover::before { opacity: 1; }

  .card-icon {
    width: 44px; height: 44px;
    display: grid; place-items: center;
    border-radius: 12px;
    background: linear-gradient(145deg, rgba(59,91,253,.12), rgba(0,194,168,.12));
    color: var(--brand);
    margin-bottom: 16px;
  }
  .card-icon svg { width: 21px; height: 21px; }

  .card h3 {
    font-size: .78rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 8px;
  }
  .card .value {
    font-size: 1.02rem;
    font-weight: 650;
    color: var(--ink);
    letter-spacing: -.01em;
    word-break: break-word;
  }
  .card .value a { transition: color .18s ease; }
  .card .value a:hover { color: var(--brand); }
  .card,.wechat-qrcode-container .hint {
    margin-top: 8px;
    font-size: .84rem;
    color: var(--muted);
    line-height: 1.55;
  }

  /* ============ 表单 + 侧栏 ============ */
  .contact-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
    gap: 28px;
    align-items: start;
  }

  .panel {
    padding: 15px 10px;
    border: 1px solid var(--line);
    border-radius: 22px;
    background: #fff;
    box-shadow: var(--shadow-sm);
  }
  .panel-title {
    font-size: 1.5rem;
    font-weight: 750;
    letter-spacing: -.025em;
  }
  .panel-sub {
    margin-top: 8px;
    color: var(--muted);
    font-size: .94rem;
  }
  .panel-head { margin-bottom: 28px; }

  .contact-form-iframe {
    border: none; 
    width: 100%; 
    height: 500px;
  }

  form { display: grid; gap: 18px; }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }

  .field { display: flex; flex-direction: column; gap: 8px; }

  .field label {
    font-size: .85rem;
    font-weight: 650;
    color: var(--ink-2);
    letter-spacing: .005em;
  }
  .field label .req { color: var(--brand); margin-left: 2px; }

  .field input,
  .field select,
  .field textarea {
    width: 100%;
    padding: 12px 15px;
    border: 1px solid var(--line);
    border-radius: 11px;
    background: #fcfdff;
    color: var(--ink);
    font-size: .95rem;
    transition: border-color .18s ease, box-shadow .18s ease, background .18s ease;
  }
  .field textarea {
    min-height: 132px;
    resize: vertical;
    line-height: 1.65;
  }
  .field input::placeholder,
  .field textarea::placeholder { color: #9aa6b8; }

  .field input:focus,
  .field select:focus,
  .field textarea:focus {
    outline: none;
    background: #fff;
    border-color: var(--brand);
    box-shadow: 0 0 0 4px rgba(59,91,253,.12);
  }

  .field select {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 44px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7a90' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 15px center;
    cursor: pointer;
  }

  .checkbox {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    font-size: .86rem;
    color: var(--muted);
    line-height: 1.6;
    cursor: pointer;
  }
  .checkbox input {
    appearance: none;
    -webkit-appearance: none;
    flex: 0 0 auto;
    width: 18px; height: 18px;
    margin-top: 2px;
    border: 1.5px solid #c9d2e0;
    border-radius: 5px;
    background: #fff;
    cursor: pointer;
    transition: background .16s ease, border-color .16s ease;
  }
  .checkbox input:checked {
    background: var(--brand) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E") center/12px no-repeat;
    border-color: var(--brand);
  }
  .checkbox input:focus-visible {
    outline: none;
    box-shadow: 0 0 0 4px rgba(59,91,253,.18);
  }
  .checkbox a { color: var(--brand); font-weight: 600; }
  .checkbox a:hover { text-decoration: underline; }

  .form-actions {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    margin-top: 4px;
  }
  .form-note { font-size: .82rem; color: var(--muted); }

  .success {
    display: none;
    align-items: center;
    gap: 12px;
    margin-top: 4px;
    padding: 14px 18px;
    border: 1px solid rgba(0,194,168,.35);
    border-radius: 12px;
    background: rgba(0,194,168,.08);
    color: #0a7f6d;
    font-size: .9rem;
    font-weight: 600;
  }
  .success.show { display: flex; animation: pop .35s ease; }
  .success svg { width: 18px; height: 18px; flex: 0 0 auto; }

  /* ---- 侧栏深色卡片 ---- */
  .side-card {
    padding: 36px 32px;
    border-radius: 22px;
    color: #dfe6f3;
    background:
      radial-gradient(520px 260px at 100% 0%, rgba(59,91,253,.5), transparent 65%),
      radial-gradient(420px 240px at 0% 100%, rgba(0,194,168,.35), transparent 62%),
      linear-gradient(160deg, #131e39, #0a1120);
    box-shadow: var(--shadow-lg);
  }
  .side-card h3 {
    font-size: 1.22rem;
    font-weight: 750;
    letter-spacing: -.02em;
    color: #fff;
  }
  .side-card > p {
    margin-top: 10px;
    font-size: .9rem;
    color: #9fb0cc;
    line-height: 1.7;
  }

  .side-list {
    list-style: none;
    padding: 0;
    margin: 26px 0 0;
    display: grid;
    gap: 20px;
  }
  .side-list li {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }
  .side-list .ico {
    flex: 0 0 auto;
    width: 38px; height: 38px;
    display: grid; place-items: center;
    border-radius: 10px;
    background: rgba(255,255,255,.08);
    border: 1px solid rgba(255,255,255,.1);
    color: #9fd7ff;
  }
  .side-list .ico svg { width: 18px; height: 18px; }
  .side-list .k {
    font-size: .74rem;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: #7f92b0;
    font-weight: 700;
  }
  .side-list .v {
    margin-top: 3px;
    font-size: .96rem;
    font-weight: 600;
    color: #fff;
  }
  .side-list .v a:hover { color: var(--accent); }

  .side-divider {
    height: 1px;
    margin: 28px 0 22px;
    background: linear-gradient(90deg, rgba(255,255,255,.16), transparent);
  }

  .socials { display: flex; gap: 10px; }
  .socials a {
    width: 38px; height: 38px;
    display: grid; place-items: center;
    border-radius: 10px;
    background: rgba(255,255,255,.07);
    border: 1px solid rgba(255,255,255,.1);
    color: #c8d6ea;
    transition: background .2s ease, color .2s ease, transform .2s ease;
  }
  .socials a:hover {
    background: rgba(255,255,255,.16);
    color: #fff;
    transform: translateY(-2px);
  }
  .socials svg { width: 17px; height: 17px; }

  /* ============ 办公室 ============ */
  .offices {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin-top: 34px;
  }
  .office {
    padding: 26px 24px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: #fff;
    box-shadow: var(--shadow-sm);
    transition: border-color .22s ease, transform .22s ease, box-shadow .22s ease;
  }
  .office:hover {
    transform: translateY(-4px);
    border-color: rgba(59,91,253,.32);
    box-shadow: var(--shadow-lg);
  }
  .office .tag {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    background: rgba(59,91,253,.09);
    color: var(--brand);
    font-size: .72rem;
    font-weight: 700;
    letter-spacing: .06em;
  }
  .office h4 {
    margin: 14px 0 8px;
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: -.015em;
  }
  .office p {
    font-size: .89rem;
    color: var(--muted);
    line-height: 1.7;
  }
  .office .link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 16px;
    font-size: .86rem;
    font-weight: 650;
    color: var(--brand);
  }
  .office .link svg { width: 14px; height: 14px; transition: transform .2s ease; }
  .office .link:hover svg { transform: translateX(3px); }

  /* ============ 地图 ============ */
  .map-block {
    position: relative;
    margin-top: 28px;
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid var(--line);
    box-shadow: var(--shadow-sm);
    height: 400px;
    background: #f1f4fa;
  }
  .map-svg { width: 100%; height: 100%; }

  .map-pin {
    position: absolute;
    left: 46%;
    top: 46%;
    width: 18px; height: 18px;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .map-pin::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--brand);
    border: 3px solid #fff;
    box-shadow: 0 6px 18px -4px rgba(59,91,253,.9);
    z-index: 2;
  }
  .map-pin::after {
    content: "";
    position: absolute;
    left: 50%; top: 50%;
    width: 18px; height: 18px;
    margin: -9px 0 0 -9px;
    border-radius: 50%;
    background: rgba(59,91,253,.45);
    animation: pulse 2.4s ease-out infinite;
    z-index: 1;
  }

  .map-card {
    position: absolute;
    left: 24px; bottom: 24px;
    z-index: 3;
    padding: 18px 22px;
    border-radius: 14px;
    background: rgba(255,255,255,.94);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    box-shadow: 0 18px 40px -22px rgba(11,18,32,.6);
    border: 1px solid rgba(255,255,255,.7);
    max-width: 280px;
  }
  .map-card strong {
    display: block;
    font-size: .95rem;
    font-weight: 700;
    letter-spacing: -.01em;
  }
  .map-card span {
    display: block;
    margin-top: 4px;
    font-size: .83rem;
    color: var(--muted);
    line-height: 1.6;
  }

  /* ============ 滚动出现动画 ============ */
  .js .reveal {
    opacity: 0;
    transform: translateY(22px);
    transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.3,1);
  }
  .js .reveal.in { opacity: 1; transform: none; }
  .js .reveal.d1 { transition-delay: .06s; }
  .js .reveal.d2 { transition-delay: .12s; }
  .js .reveal.d3 { transition-delay: .18s; }
  .js .reveal.d4 { transition-delay: .24s; }
}

@keyframes pop {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: none; }
}
@keyframes pulse {
  0%   { transform: scale(1);   opacity: .8; }
  70%  { transform: scale(3.2); opacity: 0; }
  100% { transform: scale(3.2); opacity: 0; }
}

/* ============ 响应式 ============ */
@media (max-width: 1024px) {
  .contact-page-main {
    .cards { grid-template-columns: repeat(2, 1fr); }
    .contact-layout { grid-template-columns: 1fr; }
    .offices { grid-template-columns: repeat(2, 1fr); }
  }
}

@media (max-width: 860px) {
  .contact-page-main {
    .nav-links { display: none; }
    .nav-cta { display: none; }
    .nav-toggle { display: inline-flex; }
  
    .nav-links.open {
      display: flex;
      position: absolute;
      left: 16px; right: 16px;
      top: 74px;
      flex-direction: column;
      align-items: stretch;
      gap: 4px;
      padding: 12px;
      border: 1px solid var(--line);
      border-radius: 16px;
      background: #fff;
      box-shadow: var(--shadow-lg);
    }
    .nav-links.open a { padding: 12px 14px; }
    .nav-links.open a.active::after { display: none; }
    .nav-links.open a.active { background: rgba(59,91,253,.08); }
  
    .hero { padding: 100px 0 58px; }
    .section { padding: 56px 0; }
    .side-card { padding: 30px 24px; }
    .map-block { height: 320px; }
  }
}

@media (max-width: 640px) {
  .contact-page-main {
    .wrap { padding-inline: 18px; }
    .cards { grid-template-columns: 1fr; }
    .offices { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
    .footer-cols { gap: 36px; }
    .map-card { left: 14px; right: 14px; bottom: 14px; max-width: none; }
    .footer-top { flex-direction: column; gap: 32px; }
    // .contact-form-iframe {
    //   height: 700px;
    // }
    .hero .wrap {
      flex-direction: column;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-page-main {
    *, *::before, *::after {
      animation-duration: .001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .001ms !important;
      scroll-behavior: auto !important;
    }
  }
}
</style>