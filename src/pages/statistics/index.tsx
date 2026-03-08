import { useEffect, useMemo, useState } from "react";
import { Card, Col, Row, Space, Statistic } from "antd";
import Chart from "@/components/Chart";
import {
  getOverviewData,
  getSourceData,
  getTrendData,
  type OverviewData,
  type SourceItem,
  type TrendItem,
} from "@/api/mockStatistics";

export default function Statistics() {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [trendData, setTrendData] = useState<TrendItem[]>([]);
  const [sourceData, setSourceData] = useState<SourceItem[]>([]);
  const [loading, setLoading] = useState(false);

  async function fetchData() {
    setLoading(true);
    try {
      const [overviewRes, trendRes, sourceRes] = await Promise.all([
        getOverviewData(),
        getTrendData(),
        getSourceData(),
      ]);

      setOverview(overviewRes);
      setTrendData(trendRes);
      setSourceData(sourceRes);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const lineOption: any = useMemo(() => {
    return {
      tooltip: { trigger: "axis" },
      legend: { data: ["访问量", "新增用户"] },
      grid: {
        left: 40,
        right: 20,
        top: 40,
        bottom: 30,
      },
      xAxis: {
        type: "category",
        data: trendData.map((item) => item.date),
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          name: "访问量",
          type: "line",
          smooth: true,
          data: trendData.map((item) => item.visits),
        },
        {
          name: "新增用户",
          type: "line",
          smooth: true,
          data: trendData.map((item) => item.users),
        },
      ],
    };
  }, [trendData]);

  const barOption: any = useMemo(() => {
    return {
      tooltip: { trigger: "axis" },
      grid: {
        left: 40,
        right: 20,
        top: 30,
        bottom: 30,
      },
      xAxis: {
        type: "category",
        data: trendData.map((item) => item.date),
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          name: "订单数",
          type: "bar",
          data: trendData.map((item) => item.orders),
        },
      ],
    };
  }, [trendData]);

  const pieOption: any = useMemo(() => {
    return {
      tooltip: { trigger: "item" },
      legend: {
        top: "bottom",
      },
      series: [
        {
          name: "访问来源",
          type: "pie",
          radius: "60%",
          data: sourceData.map((item) => ({
            name: item.name,
            value: item.value,
          })),
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
            },
          },
        },
      ],
    };
  }, [sourceData]);

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="总访问量" value={overview?.totalVisits || 0} />
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="总用户数" value={overview?.totalUsers || 0} />
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic title="总订单数" value={overview?.totalOrders || 0} />
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card loading={loading}>
            <Statistic
              title="转化率"
              value={overview?.conversionRate || 0}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="访问量 / 新增用户趋势" loading={loading}>
            <Chart option={lineOption} height={360} />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="订单统计" loading={loading}>
            <Chart option={barOption} height={360} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title="访问来源分布" loading={loading}>
            <Chart option={pieOption} height={420} />
          </Card>
        </Col>
      </Row>
    </Space>
  );
}