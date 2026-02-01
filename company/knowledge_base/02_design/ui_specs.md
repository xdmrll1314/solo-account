# UI Specifications: Freelancer Solo-Accounting

## 1. Design System

### Color Palette (Clean & Trustworthy)
*   **Primary (Brand)**: `Indigo-600` (#4F46E5) - 专业、冷静。
*   **Success (Profit)**: `Emerald-500` (#10B981) - 代表收入、正增长。
*   **Danger (Expense)**: `Rose-500` (#F43F5E) - 代表支出、亏损。
*   **Background**: `Slate-50` (#F8FAFC) - 极简背景，减少干扰。
*   **Surface**: `White` (#FFFFFF) - 卡片式设计。

### Typography
*   **Font Family**: Inter, sans-serif.
*   **Scale**:
    *   H1 (Dashboard Numbers): 2.25rem, Bold.
    *   H2 (Section Titles): 1.5rem, Semibold.
    *   Body: 1rem, Regular.

## 2. User Flow (Detailed)

```mermaid
graph TD
    Start[打开 App] --> Home[Dashboard 首页]
    
    Home -->|查看详情| History[流水列表页]
    Home -->|点击 + 按钮| Add[记账页]
    Home -->|点击项目卡片| Project[项目详情页]
    
    Add -->|选择收入| AddIn[输入金额/项目]
    Add -->|选择支出| AddOut[输入金额/类别]
    
    AddIn --> Save[保存]
    AddOut --> Save
    
    Save -->|自动跳转| Home
```

## 3. High-Fidelity Prototypes (HTML/Tailwind)

### 3.1 Dashboard (Mobile View)
```html
<div class="bg-slate-50 min-h-screen font-sans">
  <!-- Header -->
  <header class="bg-white p-4 shadow-sm flex justify-between items-center">
    <h1 class="text-xl font-bold text-slate-800">SoloAccount</h1>
    <div class="w-8 h-8 bg-indigo-100 rounded-full"></div>
  </header>

  <!-- Summary Cards -->
  <main class="p-4 space-y-4">
    <div class="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg">
      <p class="text-indigo-100 text-sm">本月净利润 (Net Profit)</p>
      <h2 class="text-4xl font-bold mt-1">¥ 12,450</h2>
      <div class="mt-4 flex gap-4">
        <div>
          <p class="text-xs opacity-80">总收入</p>
          <p class="font-semibold">¥ 18,200</p>
        </div>
        <div class="h-8 w-px bg-white/20"></div>
        <div>
          <p class="text-xs opacity-80">总支出</p>
          <p class="font-semibold">¥ 5,750</p>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-2 gap-4">
      <button class="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center justify-center gap-2 active:scale-95 transition">
        <div class="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-xl">+</div>
        <span class="text-slate-600 font-medium">记一笔收入</span>
      </button>
      <button class="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center justify-center gap-2 active:scale-95 transition">
        <div class="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 text-xl">-</div>
        <span class="text-slate-600 font-medium">记一笔支出</span>
      </button>
    </div>

    <!-- Recent Projects -->
    <h3 class="text-slate-500 font-semibold mt-6 mb-2">活跃项目</h3>
    <div class="space-y-3">
      <!-- Project Card A -->
      <div class="bg-white p-4 rounded-xl shadow-sm border-l-4 border-indigo-500 flex justify-between items-center">
        <div>
          <h4 class="font-bold text-slate-800">某SaaS官网开发</h4>
          <p class="text-xs text-slate-400">最后更新: 2小时前</p>
        </div>
        <div class="text-right">
          <p class="text-emerald-600 font-bold">+ ¥ 8,000</p>
          <span class="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded">进行中</span>
        </div>
      </div>
      
      <!-- Project Card B -->
      <div class="bg-white p-4 rounded-xl shadow-sm border-l-4 border-slate-300 flex justify-between items-center">
        <div>
          <h4 class="font-bold text-slate-800">日常运营支出</h4>
          <p class="text-xs text-slate-400">服务器 / 订阅</p>
        </div>
        <div class="text-right">
          <p class="text-rose-500 font-bold">- ¥ 1,200</p>
        </div>
      </div>
    </div>
  </main>
</div>
```

### 3.2 Transaction Input (Bottom Sheet Concept)
*   **布局**: 既然追求“极速”，建议采用从底部弹出的半屏模态框 (Bottom Sheet)，而不是跳转新页面。
*   **键盘**: 进入页面自动聚焦金额输入框，并弹出数字键盘。
