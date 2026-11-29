const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const Module = require('node:module')
const path = require('node:path')
const filename = path.join(__dirname, 'telemetry.ts')
const compiled = new Module(filename, module)
compiled.filename = filename
compiled.paths = module.paths
compiled._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText, filename)
const { parseTelemetry, createMockMessage, adaptTelemetry } = compiled.exports
const config = { systems: { thrust: { zones: [], cylinders: [] }, synchronousGrouting: { channelIds: [1, 2, 5] }, chamberPressure: { points: [{ position: 12 }] } } }
test('normalizes numeric and boolean strings without coercing invalid values to zero', () => {
  const result = parseTelemetry(JSON.stringify({ tbmCode: 'a', sampledAt: new Date().toISOString(), values: { b000000001: 'false', s010109001: '1.2', s050001001: '', s050100008: 1.5, unknown: 3 } }))
  assert.deepEqual(result.values, { b000000001: false, s010109001: 1.2, s050001001: null, s050100008: null })
  assert.throws(() => parseTelemetry('{}'))
})
test('mock JSON passes through the adapter with table codes and unit conversion', () => {
  const msg = parseTelemetry(JSON.stringify(createMockMessage('demo-001', 0)))
  const data = adaptTelemetry(msg, config)
  assert.equal(data.operation.ringNo, 1017)
  assert.equal(data.thrust.zones.A.stroke, 800)
  assert.equal(data.thrust.zones.A.pressure, 18)
  assert.equal(data.channels[0].pressure, 0.45)
  assert.equal(data.channels[0].ringTotal, 1.2)
  assert.equal(data.channels[2].key, 'no5')
  assert.equal(data.guidance.frontPoint.horizontal, 8)
  assert.equal(data.cutterhead.rotationStatus, 'left')
})
test('absent fields stay null and advancing samples change live values', () => {
  assert.equal(adaptTelemetry({ values: {} }, config).thrust.totalThrust, null)
  assert.notEqual(createMockMessage('a', 0).values.s050100009, createMockMessage('a', 1).values.s050100009)
})

