import Image from "next/image"

import { OperationOverview } from "@workspace/hmi/components/operation-overview"

import { simulatorData } from "./simulator-data"

export function SimulatorOverview() {
  return (
    <OperationOverview
      logo={
        <Image
          src="/globe.svg"
          alt="中交天和"
          width={64}
          height={64}
          className="h-16 w-auto object-contain"
        />
      }
      {...simulatorData.operation}
    />
  )
}