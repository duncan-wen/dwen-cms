/** What `<GatewayAnimation />` says, beside the picture: its caption and, for screen readers, its steps. */
export const GATEWAY_CAPTION =
  "示意動畫：三個部門的每一次呼叫都經過 AI Gateway，一筆筆記到各自的帳上；沒被授權的模型、用完預算的 Agent，都在 Gateway 被擋下。";
export const GATEWAY_STEPS = [
  "行銷部、客服 Agent、工程師的每一次呼叫，都先經過 AI Gateway，再送到模型。",
  "每一次呼叫都記到該部門的帳上。",
  "行銷部想用沒被授權的高階模型，在 Gateway 被擋下。",
  "客服 Agent 一直重複呼叫，把預算用完後，之後的呼叫全部被擋下，其他部門照常。",
];

/** The notes the scene shows as the Gateway turns calls back. */
export const DENIED_NOTE = "✕ 行銷部要用高階模型：未授權";
export const BUDGET_NOTE = "✕ 客服 Agent 預算用完：擋下";
