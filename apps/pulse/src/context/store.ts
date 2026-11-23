import { TbmAssignmentContext } from "@workspace/tbm-core/assignment"
import type { TbmCode } from "@workspace/tbm-core"
import type {
  ParameterCode,
} from "@workspace/tbm-core/parameter"
import type { TbmRealtimeContext } from "./types"

import { ParameterContext } from "./parameter/types"

type ContextPatch = {
  assignment?: TbmAssignmentContext
  parameters?: Record<ParameterCode, ParameterContext>

}

type ContextListener = (tbmCode: string) => void

export class TbmRealtimeContextStore {
  private map = new Map<string, TbmRealtimeContext>()

  private listeners = new Set<ContextListener>()

  // ========================================
  // 查询
  // ========================================

  get(tbmCode: string): TbmRealtimeContext | undefined {
    return this.map.get(tbmCode)
  }

  getByAssignmentId(assignmentId: string): TbmRealtimeContext | undefined {
    for (const context of this.map.values()) {
      if (context.assignment.id === assignmentId) {
        return context
      }
    }

    return undefined
  }

  has(tbmCode: string): boolean {
    return this.map.has(tbmCode)
  }

  values(): TbmRealtimeContext[] {
    return [...this.map.values()]
  }

  get size(): number {
    return this.map.size
  }

  // ========================================
  // 基础操作
  // ========================================

  /**
   * 新增或整体覆盖一台 TBM Context
   */
  set(tbmCode: string, context: TbmRealtimeContext): void {
    if (context.assignment.tbm_code !== tbmCode) {
      throw new Error("TBM code mismatch")
    }

    this.map.set(tbmCode, context)
    this.emit(tbmCode)
  }

  /**
   * 局部更新 Context
   * runtime / rules 使用嵌套浅合并
   */
  update(tbmCode: string, patch: ContextPatch): boolean {
    const current = this.map.get(tbmCode)

    if (!current) return false

    if (patch.assignment && patch.assignment.tbm_code !== tbmCode) {
      throw new Error("TBM code mismatch")
    }

    const next: TbmRealtimeContext = {
      ...current,
      ...patch,
    }

    this.map.set(tbmCode, next)
    this.emit(tbmCode)

    return true
  }


  /**
   * 启动时全量替换
   */
  replace(contexts: TbmRealtimeContext[]): void {
    const next = new Map<string, TbmRealtimeContext>()

    for (const context of contexts) {
      next.set(context.assignment.tbm_code!, context)
    }

    this.map = next
    this.emit("*")
  }

  remove(tbmCode: string): boolean {
    const deleted = this.map.delete(tbmCode)

    if (deleted) {
      this.emit(tbmCode)
    }

    return deleted
  }

  clear(): void {
    this.map.clear()
    this.emit("*")
  }

  // ========================================
  // Assignment
  // ========================================

  updateAssignment(
    tbmCode: string,
    assignment: TbmAssignmentContext
  ): boolean {
    const context = this.map.get(tbmCode)

    if (!context) return false

    // 施工任务发生变化
    if (context.assignment.id !== assignment.id) {
      this.set(tbmCode, {
        assignment,
        parameters: {}
      })

      return true
    }

    // 同一施工任务只更新 Assignment
    return this.update(tbmCode, {
      assignment,
    })
  }

  updateParameters(
    tbmCode: TbmCode,
    parameterRows: ParameterContext[]
  ): boolean {
    const context = this.map.get(tbmCode)
    if (!context) return false

    // 1. 数组转换为 Record
    const parameters = Object.fromEntries(
      parameterRows.map((row) => [row.code, row])
    ) as Record<ParameterCode, ParameterContext>


    // 3. 更新 Context
    this.map.set(tbmCode, {
      ...context,
      parameters,
    })

    this.emit(tbmCode)

    return true
  }

  // ========================================
  // Subscribe
  // ========================================

  subscribe(callback: ContextListener): () => void {
    this.listeners.add(callback)

    return () => {
      this.listeners.delete(callback)
    }
  }

  private emit(tbmCode: string): void {
    for (const listener of this.listeners) {
      try {
        listener(tbmCode)
      } catch (error) {
        console.error("[TbmRealtimeContextStore] listener error", error)
      }
    }
  }
}

export const tbmRealtimeContextStore = new TbmRealtimeContextStore()
