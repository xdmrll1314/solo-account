# Trae 多 Agent 协同工作流指南

本指南将指导您如何在 Trae 中利用“角色扮演”机制，实现 PM、后端、iOS 和架构师的多 Agent 协同开发。

## 1. 核心机制

在 Trae 中实现多 Agent 协同，本质上是 **Context Switching (上下文切换)**。
我们通过加载不同的 **Role Prompt (角色提示词)**，让 Trae 在不同阶段“变身”为不同的专家。

所有中间产出都通过 **文件系统** (`docs/`) 进行持久化，作为 Agent 之间的“交接棒”。

## 2. 角色库 (Prompt Templates)

我们已为您在 `docs/prompts/` 目录下预置了以下角色：

| 阶段 | 角色 | 文件路径 | 职责 |
| :--- | :--- | :--- | :--- |
| **Step 1** | **Product Manager** | `docs/prompts/01_product_manager.md` | 将想法转化为 PRD |
| **Step 2** | **Backend Lead** | `docs/prompts/02_backend_lead.md` | 后端可行性与 API 设计 |
| **Step 2** | **iOS Lead** | `docs/prompts/03_ios_lead.md` | 客户端体验与接口需求 |
| **Step 3** | **Architect** | `docs/prompts/04_architect.md` | 冲突解决与最终定案 |

## 3. 实战操作流程 (Step-by-Step)

### Step 1: 需求定义 (PM 模式)
在对话框中输入：
> "请读取 @docs/prompts/01_product_manager.md 的内容，并扮演该角色。我想做一个【在此输入你的功能想法】。"

Trae 将生成 `docs/specs/requirements.md`。

### Step 2: 技术评审 (Lead 模式)
**后端评审**:
> "请读取 @docs/prompts/02_backend_lead.md，对当前需求进行评审。"

**iOS 评审**:
> "请读取 @docs/prompts/03_ios_lead.md，对当前需求进行评审。"

Trae 将分别生成 `docs/reviews/backend_review.md` 和 `docs/reviews/ios_review.md`。

### Step 3: 决策与定案 (Architect 模式)
在对话框中输入：
> "请读取 @docs/prompts/04_architect.md，根据上述评审结果，解决冲突并输出最终方案。"

Trae 将生成 `docs/specs/api_definitions.md` 和 `docs/specs/database_schema.md`。

### Step 4: 进入开发 (Coder 模式)
最后，作为开发者，你可以直接指令：
> "根据 @docs/specs/api_definitions.md，请实现 User Controller 代码。"

## 4. 技巧与最佳实践

1.  **显式 @ 引用**: 始终使用 `@文件名` 来引用 Prompt 和上下文文件，确保 Trae 读取到准确内容。
2.  **迭代修改**: 如果你对 PM 产出的需求不满意，直接在对话中修正，或者手动修改 markdown 文件，然后再进入下一步。
3.  **Skill 自动化**: 未来可以使用 Skill 将上述步骤封装成命令，例如 `run-agent pm`。

---
*Created for OneDayOneProject*
