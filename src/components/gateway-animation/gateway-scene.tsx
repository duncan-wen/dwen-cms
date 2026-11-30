import { BLUE, GREEN, INK, type Point, RULE, SceneCanvas, WOOD } from "../job-shifts-animation/scene-kit";
import {
  Box,
  departures,
  inPort,
  LEG_SECONDS,
  outPort,
  type Rect,
  span,
  type Trip,
  Trips,
  useSeconds,
  WARN,
  Wire,
} from "../oversell-animation/flow-kit";
import { BUDGET_NOTE, DENIED_NOTE } from "./gateway";

/** How long the scene runs, in seconds; it holds its finished frame for the last stretch. */
export const GATEWAY_SECONDS = 14;

/** When the first calls leave, and when the last ones do. */
const FIRST_CALL = 0.8;
const LAST_CALL = 11.6;
/** When 行銷部 asks for the model it may not use. */
const DENIED_CALL = 3.5;
/** When 客服 Agent starts calling in a loop, and how often it calls then. */
const LOOP_START = 6;
const LOOP_EVERY = 0.22;
/** How many of 客服 Agent's calls its budget pays for. */
const AGENT_BUDGET_CALLS = 20;
/** The share of a bar each call of 行銷部 and of 工程師 fills. */
const CALL_SHARE = 0.025;

const GATEWAY: Rect = { x: 184, y: 50, width: 124, height: 156 };
const GENERAL: Rect = { x: 376, y: 62, width: 110, height: 50 };
const PREMIUM: Rect = { x: 376, y: 144, width: 110, height: 50 };
const team = (row: number): Rect => ({ x: 14, y: 50 + row * 56, width: 120, height: 44 });
const MARKETING = { name: "行銷部", box: team(0), colour: BLUE };
const AGENT = { name: "客服 Agent", box: team(1), colour: GREEN };
const ENGINEERS = { name: "工程師", box: team(2), colour: WOOD };
type Team = typeof MARKETING;
const TEAMS: Team[] = [MARKETING, AGENT, ENGINEERS];

/** Where a team's calls enter the Gateway: its left edge, level with the team. */
const gatewayIn = ({ box }: Team): Point => ({ x: GATEWAY.x, y: inPort(box).y });
/** Where calls leave the Gateway for a model: its right edge, level with the model. */
const gatewayOut = (model: Rect): Point => ({ x: GATEWAY.x + GATEWAY.width, y: inPort(model).y });

/** A call the Gateway lets through: team, Gateway, model. */
const passed = (who: Team, model: Rect, start: number): Trip => ({
  start,
  path: [outPort(who.box), gatewayIn(who), gatewayOut(model), inPort(model)],
  colours: [who.colour, who.colour, who.colour],
});
/** A call the Gateway turns back: it turns the warning colour at the Gateway and goes home. */
const turnedBack = (who: Team, start: number): Trip => ({
  start,
  path: [outPort(who.box), { x: GATEWAY.x - 6, y: inPort(who.box).y }, outPort(who.box)],
  colours: [who.colour, WARN],
});
/** When a call reaches the Gateway, where it is booked or turned back. */
const atGateway = (start: number) => start + LEG_SECONDS;

const MARKETING_CALLS = departures(FIRST_CALL, LAST_CALL, 0.6);
const ENGINEER_CALLS = departures(FIRST_CALL + 0.3, LAST_CALL, 0.7);
/** 客服 Agent calls now and then, then in a loop; the Gateway books the calls its budget pays for. */
const AGENT_CALLS = [
  ...departures(FIRST_CALL + 0.2, LOOP_START - 0.2, 0.9),
  ...departures(LOOP_START, LAST_CALL, LOOP_EVERY),
];
const AGENT_BOOKED = AGENT_CALLS.slice(0, AGENT_BUDGET_CALLS);
const AGENT_REFUSED = AGENT_CALLS.slice(AGENT_BUDGET_CALLS);
/** When 客服 Agent's last paid call is booked: its budget is spent. */
const BUDGET_SPENT = atGateway(AGENT_BOOKED.at(-1)!);

const TRIPS: Trip[] = [
  ...MARKETING_CALLS.map((start) => passed(MARKETING, GENERAL, start)),
  turnedBack(MARKETING, DENIED_CALL),
  ...ENGINEER_CALLS.map((start) => passed(ENGINEERS, PREMIUM, start)),
  ...AGENT_BOOKED.map((start) => passed(AGENT, GENERAL, start)),
  ...AGENT_REFUSED.map((start) => turnedBack(AGENT, start)),
];

/** How many of `calls` the Gateway has booked by `now`. */
const countBooked = (calls: number[], now: number) => calls.filter((start) => atGateway(start) <= now).length;

const BAR_Y = 306;
const BAR_WIDTH = 140;
const BAR_HEIGHT = 16;

type SpendBarProps = { x: number; label: string; share: number; colour: string };

/** A team's spend: its name over a track, filled by the share of its budget it has used. */
function SpendBar({ x, label, share, colour }: SpendBarProps) {
  return (
    <g>
      <text x={x} y={BAR_Y - 10} fontSize={19} fill={INK}>
        {label} 預算
      </text>
      <rect x={x} y={BAR_Y} width={BAR_WIDTH} height={BAR_HEIGHT} rx={4} fill="none" stroke={RULE} strokeWidth={1} />
      <rect x={x} y={BAR_Y} width={BAR_WIDTH * Math.min(1, share)} height={BAR_HEIGHT} rx={4} fill={colour} />
    </g>
  );
}

/**
 * Every model call of three teams passes through one AI Gateway, which books it to the team's
 * spend; it turns back 行銷部's call to a model it may not use, and every call 客服 Agent makes
 * once its budget is spent, while the other teams carry on.
 */
export function GatewayScene() {
  const now = useSeconds();
  const spent = now >= BUDGET_SPENT;
  return (
    <SceneCanvas name="gateway">
      <g opacity={span(now, 0, 0.6)}>
        <text x={250} y={30} textAnchor="middle" fontSize={20} fontWeight={600} fill={INK}>
          每一次呼叫都經過 Gateway
        </text>
        {TEAMS.map((who) => (
          <Wire key={who.name} from={outPort(who.box)} to={gatewayIn(who)} />
        ))}
        <Wire from={gatewayOut(GENERAL)} to={inPort(GENERAL)} />
        <Wire from={gatewayOut(PREMIUM)} to={inPort(PREMIUM)} />
        <Trips trips={TRIPS} now={now} />
        {TEAMS.map((who) => (
          <Box key={who.name} {...who.box} label={who.name} colour={who.colour} />
        ))}
        <Box {...GATEWAY} label="AI Gateway" detail="記帳・權限" />
        <Box {...GENERAL} label="一般模型" />
        <Box {...PREMIUM} label="高階模型" />
        <text
          x={14}
          y={240}
          fontSize={19}
          fill={WARN}
          opacity={span(now, atGateway(DENIED_CALL), atGateway(DENIED_CALL) + 0.4)}
        >
          {DENIED_NOTE}
        </text>
        <text x={14} y={266} fontSize={19} fill={WARN} opacity={span(now, BUDGET_SPENT, BUDGET_SPENT + 0.4)}>
          {BUDGET_NOTE}
        </text>
        <SpendBar
          x={14}
          label={MARKETING.name}
          share={countBooked(MARKETING_CALLS, now) * CALL_SHARE}
          colour={MARKETING.colour}
        />
        <SpendBar
          x={180}
          label={AGENT.name}
          share={countBooked(AGENT_BOOKED, now) / AGENT_BUDGET_CALLS}
          colour={spent ? WARN : AGENT.colour}
        />
        <SpendBar
          x={346}
          label={ENGINEERS.name}
          share={countBooked(ENGINEER_CALLS, now) * CALL_SHARE}
          colour={ENGINEERS.colour}
        />
      </g>
    </SceneCanvas>
  );
}
