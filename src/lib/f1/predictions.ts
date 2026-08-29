import type { RoundResult } from "./season";

export const WINNER_POLL_PREFIX = "winner-r";

export function winnerPollKey(round: number): string {
  return `${WINNER_POLL_PREFIX}${round}`;
}

export function raceChatRoom(round: number): string {
  return `race-r${round}`;
}

export function roundFromPollKey(key: string): number | null {
  if (!key.startsWith(WINNER_POLL_PREFIX)) return null;
  const round = Number(key.slice(WINNER_POLL_PREFIX.length));
  return Number.isInteger(round) && round > 0 ? round : null;
}

export function winnerOf(result: RoundResult | undefined): string | null {
  return (
    result?.classification.find((row) => row.position === 1)?.driverId ?? null
  );
}

export type PredictionRow = {
  round: number;
  pick: string;
  winner: string | null;
  correct: boolean | null;
};

export type PredictionScore = {
  rows: PredictionRow[];
  made: number;
  resolved: number;
  correct: number;
  accuracy: number | null;
};

export function scorePredictions(
  votes: { poll_key: string; option_id: string }[],
  rounds: Record<number, RoundResult>,
): PredictionScore {
  const rows: PredictionRow[] = [];

  for (const vote of votes) {
    const round = roundFromPollKey(vote.poll_key);
    if (round === null) continue;
    const winner = winnerOf(rounds[round]);
    rows.push({
      round,
      pick: vote.option_id,
      winner,
      correct: winner === null ? null : winner === vote.option_id,
    });
  }

  rows.sort((a, b) => b.round - a.round);

  const resolved = rows.filter((row) => row.correct !== null).length;
  const correct = rows.filter((row) => row.correct === true).length;

  return {
    rows,
    made: rows.length,
    resolved,
    correct,
    accuracy: resolved ? Math.round((correct / resolved) * 100) : null,
  };
}
