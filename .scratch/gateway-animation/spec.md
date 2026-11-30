# Spec: Gateway Animation

**Status:** ready-for-agent

## Problem Statement

The Owner's Post 「模型可以百家爭鳴，帳單和權限不行：談企業的 AI Gateway」 argues that when a company's teams and AI agents each call models their own way, nobody can say who spent what or who may use which model, and an AI Gateway fixes that by putting one service in the path of every model call. Its two Mermaid diagrams show where the Gateway sits and how an agent's loop crosses it, but not what a Reader most needs to picture: calls flowing through one place, each one booked to a team, and the Gateway turning some back. The Owner asked for an Animation of it (2026-12-01, in chat).

## Solution

One Animation (「示意動畫」), `<GatewayAnimation />`, built like `<CentralStockAnimation />` on `AnimationFigure` and `flow-kit`, placed in that Post where it explains what the Gateway provides. The Post places it in its own PR, after this one merges.

## User Stories

1. As a Reader, I want to watch three teams' calls all pass through one Gateway on their way to the models, each team's spend bar growing as its calls land, so I see that one place books every call.
2. As a Reader, I want to watch the Gateway turn back a call to a model the team isn't allowed, so I see what permission control means.
3. As a Reader, I want to watch an AI agent call the model again and again until its budget is spent, and then every call it makes turned back while the other teams carry on, so I see why an agent needs a budget.
4. As a Reader who asked for reduced motion, I want the finished frame, still.
5. As a screen-reader user, I want the same steps as text.

## Implementation Decisions

- **One-off component** in `src/components/gateway-animation/`, no props, its words in that folder, drawn on `scene-kit`'s canvas (500×340, 30fps) with `flow-kit`'s `Box`, `Wire`, `Trips`, `span`, `useSeconds` and `WARN`. Abstract shapes only: boxes, dots for calls, bars for spend, short labels at 19px or more in scene pixels.
- **Layout**: left, three team boxes 「行銷部」「客服 Agent」「工程師」, each its own colour; middle, one tall box 「AI Gateway」 with 「記帳・權限」 under it; right, two model boxes 「一般模型」 and 「高階模型」. Under them, one spend bar per team with its name, filling as its calls land.
- **Storyboard**, about 14 seconds:
  - The three teams send calls (dots) through the Gateway: 行銷部 and 客服 Agent to 一般模型, 工程師 to 高階模型. Each team's bar grows as its calls arrive.
  - About 3 seconds in, a 行銷部 dot heads for 高階模型, turns the warning colour at the Gateway and comes back; the note 「✕ 行銷部要用高階模型：未授權」 appears.
  - From about 6 seconds, 客服 Agent sends calls much faster (an agent loop). Its bar fills; once full it turns the warning colour, and from then on its dots turn the warning colour at the Gateway and come back; the note 「✕ 客服 Agent 預算用完：擋下」 appears. The other two teams keep going.
  - Finished frame: both notes, 客服 Agent's bar full in the warning colour, the other two bars part-filled.
- **Caption**: 「示意動畫：三個部門的每一次呼叫都經過 AI Gateway，一筆筆記到各自的帳上；沒被授權的模型、用完預算的 Agent，都在 Gateway 被擋下。」
- **Screen-reader list**:
  1. 行銷部、客服 Agent、工程師的每一次呼叫，都先經過 AI Gateway，再送到模型。
  2. 每一次呼叫都記到該部門的帳上。
  3. 行銷部想用沒被授權的高階模型，在 Gateway 被擋下。
  4. 客服 Agent 一直重複呼叫，把預算用完後，之後的呼叫全部被擋下，其他部門照常。
- **Component map**: joins `src/mdx/components.tsx`.

## Testing Decisions

- Smoke tests: the animation smoke Post places it, and it joins the loop in `e2e/smoke.spec.ts` that tests the other Post Animations: caption and screen-reader list; waits until scrolled to, plays, finishes and offers 重播; with reduced motion it is `still` with no 重播.
- `pnpm shots /posts/animation-smoke-post` and its mid-play crops with `?at=`: read by the agent in both themes at both widths, and shown to the Owner.

## Out of Scope

- The Post itself, which ships in its own PR.
- Real amounts: the bars show shares of a budget, not dollars; the Post's numbers come from its own run.

## Further Notes

- Storyboard proposed to the Owner on 2026-12-01 in chat (calls flowing into the Gateway, a spend counter per team, an unauthorised model turned back, an agent's budget running out); the Owner chose 「圖加動畫」.

## Comments

- Built in ticket 01. From review and the screenshots: the scene carries a title, 「每一次呼叫都經過 Gateway」; each bar reads 「<部門> 預算」 so a Reader knows it is spend against a budget; a call is booked when it reaches the Gateway, the place that books it, rather than when it reaches the model; 行銷部's refused call leaves at 3.5 seconds, between two of its ordinary calls, so it doesn't run on top of one.
