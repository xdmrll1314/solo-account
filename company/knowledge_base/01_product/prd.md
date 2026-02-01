# PRD: Freelancer Solo-Accounting (自由职业者极简记账)

## 1. Market Research (市场调研)
自由职业者记账市场目前主要由两类产品占据：
*   **传统会计软件 (QuickBooks/Xero)**: 功能过于强大且昂贵，适合中小企业，不适合个人。
*   **个人记账 APP (鲨鱼记账/随手记)**: 侧重于生活消费，缺乏“项目”、“合同”、“发票”等商业维度。

**竞品分析**:
*   *Wave*: 免费但功能较重，移动端体验一般。
*   *Bonsai*: 专注于合同和提案，记账功能较弱，且昂贵。

**机会点**: 针对“一人公司”设计的极简财务工具，强调“项目维度”的收支管理和“税务预估”。

## 2. User Analysis (用户分析)
*   **Target Audience**: 独立开发者、设计师、撰稿人、插画师。
*   **Pain Points**:
    *   分不清生活账和生意账。
    *   不知道某个项目到底是赚了还是亏了（投入时间 vs 收入）。
    *   年底报税时手忙脚乱，发票找不到。

## 3. MVP Definition (MVP 范围)
为了快速验证市场，V1.0 版本仅包含以下核心功能：
*   **P0 (Core)**:
    *   **Dashboard**: 本月收入、本月支出、预估净利润。
    *   **Transaction**: 快速记录一笔收入/支出，支持关联“项目”标签。
    *   **Projects**: 创建项目，查看单项目的盈亏表。
*   **P1 (Later)**: 发票生成、多币种、税务预估、银行自动同步。

## 4. Functional Requirements (功能详情)

### 4.1 Dashboard
*   展示三个大数字：Total Income, Total Expense, Net Profit.
*   展示最近 5 笔交易记录。

### 4.2 Transaction Entry
*   字段：金额、日期、类型 (In/Out)、类别 (软件订阅/外包/服务器/工资)、关联项目 (Optional)、备注。
*   交互：极简表单，3 秒内完成录入。

### 4.3 Project Management
*   列表页：展示所有项目及当前盈亏状态。
*   详情页：该项目下的所有流水记录。

## 5. User Flow
```mermaid
graph TD
    A[Home Dashboard] -->|Click +| B[Add Transaction]
    B --> C{Type?}
    C -->|Income| D[Select Project]
    C -->|Expense| E[Select Category]
    D --> F[Save]
    E --> F
    F --> A
```

## 6. Success Metrics
*   用户首周留存率 > 40%。
*   平均单次记账耗时 < 5秒。
