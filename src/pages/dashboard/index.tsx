import { Card, Col, Row, Segmented, Space, Statistic, Typography } from "antd";
import { useEffect, useMemo, useState } from "react";
import Chart from "@/components/Chart";
import { getDashboard, type DashboardMetrics, type TrendPoint } from "@/api/mockDashboard";

type Range = "7d" | "30d" | "90d";

export default function Dashboard() {
  const [range, setRange] = useState<Range>("7d");
  const [loading, setLoading] = useState(false);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [points, setPoints] = useState<TrendPoint[]>([]);

  async function fetchData(r: Range) {
    setLoading(true);
    try {
      const res = await getDashboard(r);
      setMetrics(res.metrics);
      setPoints(res.points);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData(range);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range]);

  const dates = useMemo(() => points.map((p) => p.date), [points]);
  const pvSeries = useMemo(() => points.map((p) => p.pv), [points]);
  const uvSeries = useMemo(() => points.map((p) => p.uv), [points]);
  const orderSeries = useMemo(() => points.map((p) => p.orders), [points]);

  const lineOption = useMemo(
    () => ({
      tooltip: { trigger: "axis" },
      legend: { data: ["PV", "UV"] },
      grid: { left: 30, right: 16, top: 36, bottom: 24, containLabel: true },
      xAxis: { type: "category", data: dates },
      yAxis: { type: "value" },
      series: [
        { name: "PV", type: "line", smooth: true, data: pvSeries },
        { name: "UV", type: "line", smooth: true, data: uvSeries }
      ],
    }),
    [dates, pvSeries, uvSeries]
  );

  const barOption = useMemo(
    () => ({
      tooltip: { trigger: "axis" },
      legend: { data: ["Orders"] },
      grid: { left: 30, right: 16, top: 36, bottom: 24, containLabel: true },
      xAxis: { type: "category", data: dates },
      yAxis: { type: "value" },
      series: [{ name: "Orders", type: "bar", data: orderSeries }],
    }),
    [dates, orderSeries]
  );

  const conversionPercent = metrics ? (metrics.conversion * 100).toFixed(2) : "0.00";

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Card>
        <Row justify="space-between" align="middle">
          <Col>
            <Typography.Title level={4} style={{ margin: 0 }}>
              仪表盘
            </Typography.Title>
            <Typography.Text type="secondary">
              时间范围切换会重新拉取数据（Mock），用于演示数据驱动 UI
            </Typography.Text>
          </Col>
          <Col>
            <Segmented
              value={range}
              onChange={(v) => setRange(v as Range)}
              options={[
                { label: "近 7 天", value: "7d" },
                { label: "近 30 天", value: "30d" },
                { label: "近 90 天", value: "90d" },
              ]}
            />
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="PV（总访问）" value={metrics?.pv ?? 0} />
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="UV（总访客）" value={metrics?.uv ?? 0} />
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="订单数" value={metrics?.orders ?? 0} />
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="转化率" value={`${conversionPercent}%`} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="PV / UV 趋势" loading={loading}>
            <Chart option={lineOption} height={340} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="订单趋势" loading={loading}>
            <Chart option={barOption} height={340} />
          </Card>
        </Col>
      </Row>
    </Space>
  );
}