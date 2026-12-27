import { ringExcavationStatsSchema } from "@workspace/tbm-core/assignment"
import type { RingExcavationStatsInput } from "@workspace/tbm-core/assignment"
import { ringRepository } from "./repository"

export async function getRingExcavationStats(input: RingExcavationStatsInput) {
  const params = ringExcavationStatsSchema.parse(input)

  return ringRepository.getExcavationStats(params)
}
