# 01: GatewayAnimation

**What to build:** `<GatewayAnimation />` as the spec describes, in the component map and the animation smoke Post. See `../spec.md`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-human

- [x] Plays the storyboard: three teams' calls through the Gateway with their spend bars growing, 行銷部's call to 高階模型 turned back, 客服 Agent's budget running out and its later calls turned back while the others carry on
- [x] Finished frame, caption and screen-reader list as the spec words them
- [x] Smoke tests: caption and list, waits then plays then 重播, reduced motion still
- [x] Finished frame and mid-play crops read in both themes at 1280 and 375 px; every label readable at 375 px
- [ ] Owner OK on the screenshots

## Comments

- Built as the spec words it. From reading the screenshots: the team boxes are 120 wide so 「客服 Agent」 fits, and each bar reads 「<部門> 預算」 so a Reader knows the bar is spend against a budget.
