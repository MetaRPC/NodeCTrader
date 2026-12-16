# NodeCTrader

Node.js and TypeScript SDK for the MetaRPC cTrader API. You read accounts, stream prices and trade over gRPC. You run no trading terminal.

!!! warning "Demo accounts only for now"
    The production service currently accepts cTrader demo accounts, not live ones.

!!! warning "Money"
    An open connection is billed until `disconnect`. The first hour is the minimum. Closing your program does not stop it.

## Estimate the cost of a cTrader demo connection

[Open the terminal cost calculator](https://mrpc.pro/tools/terminal-cost?lang=en&utm_source=github&utm_medium=referral&utm_campaign=sdk_docs_cost&utm_content=nodectrader_en&platform=ct) and select **cTrader / TradeLocker**. For one short paid test, enter **1 terminal**, **0 copiers**, **1 day** and **1 hour**. Use the full first hour even if you disconnect after ten minutes. The calculator does not connect to your account.

<details>
<summary>Cost calculator in 16 languages</summary>
<p>
<a lang="en" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=en&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_en&amp;platform=ct">English</a> ·
<a lang="es" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=es&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_es&amp;platform=ct">Español</a> ·
<a lang="pt" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=pt&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_pt&amp;platform=ct">Português</a> ·
<a lang="fr" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=fr&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_fr&amp;platform=ct">Français</a> ·
<a lang="ru" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=ru&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_ru&amp;platform=ct">Русский</a> ·
<a lang="zh" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=zh&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_zh&amp;platform=ct">中文</a> ·
<a lang="ja" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=ja&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_ja&amp;platform=ct">日本語</a> ·
<a lang="ko" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=ko&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_ko&amp;platform=ct">한국어</a> ·
<a lang="vi" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=vi&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_vi&amp;platform=ct">Tiếng Việt</a> ·
<a lang="id" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=id&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_id&amp;platform=ct">Bahasa Indonesia</a> ·
<a lang="th" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=th&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_th&amp;platform=ct">ไทย</a> ·
<a lang="tr" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=tr&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_tr&amp;platform=ct">Türkçe</a> ·
<a lang="ar" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=ar&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_ar&amp;platform=ct">العربية</a> ·
<a lang="hi" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=hi&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_hi&amp;platform=ct">हिन्दी</a> ·
<a lang="bn" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=bn&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_bn&amp;platform=ct">বাংলা</a> ·
<a lang="ur" dir="auto" href="https://mrpc.pro/tools/terminal-cost?lang=ur&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=sdk_docs_cost&amp;utm_content=nodectrader_ur&amp;platform=ct">اردو</a>
</p>
</details>

| Page | What you find there |
| :-- | :-- |
| [Getting started](getting-started.md) | install, sign in, read your balance |
| [Sign-in and billing](sign-in.md) | keys, trial, sign-in, connections and what they cost |
| [Trading safely](trading-safely.md) | what to do when an answer is lost |
| [Streaming](streaming.md) | live quotes, trades and account figures |
| [Errors](errors.md) | error types and codes |
| [CTraderAccount](account.md) | every API call |
| [CTraderService](service.md) | symbol names and plain values |
| [CTraderSugar](sugar.md) | one-line trading |
