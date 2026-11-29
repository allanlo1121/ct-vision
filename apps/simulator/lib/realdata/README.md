# Simulator telemetry

数据链路：参数编号和值 → JSON 消息 → `parseTelemetry` 校验/归一化 → `adaptTelemetry` → HMI 组件。

`parameter-catalog.json` 是用户参数 CSV（GBK）的 UTF-8 快照。当前 mock 每秒发送主界面已映射参数，未映射字段显示 `--`。这只是浏览器内模拟消息，不会连接真实 broker。

建议 MQTT topic：`tbm/{tbmCode}/telemetry`，payload：

```json
{"tbmCode":"demo-001","sampledAt":"2026-11-29T10:00:00Z","values":{"s050100008":1017,"s010109001":1.2,"b000000001":true}}
```

目前每条消息按完整快照处理，缺失值为空；如果生产端发送增量，需要在设备独立缓存中合并，并对过期值置空。接入 MQTT 时使用同一解析、转换入口，按设备过滤消息，并处理乱序、断线和数据过期。浏览器连接需 MQTT over WebSocket，凭据由服务端提供。

单位换算：注浆 bar → MPa（×0.1）、L → m³（×0.001）；螺机回转压力 bar → MPa。

待设备确认的位置约定：土压 #1… 按当前配置的测点顺序排列；铰接位移 #1/#2/#3/#4 暂按上/下/左/右。表内没有安装方位，真实接入前必须核实。螺机闸门是 mm 行程，界面要求百分比，缺少满行程配置因此不直接映射。二次注浆、PLC 通讯/报警、掘进时间、目标行程等无明确绑定，保持未知。

测试：在仓库根目录执行 `node --test apps/simulator/lib/realdata/telemetry.test.cjs`。
