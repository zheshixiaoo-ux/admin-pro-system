import { useEffect, useMemo, useRef } from "react";
import * as echarts from "echarts";

type Props = {
  option: echarts.EChartsOption;
  height?: number;
};

export default function Chart({ option, height = 320 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const chart = useMemo(() => ({ instance: null as echarts.ECharts | null }), []);

  useEffect(() => {
    if (!ref.current) return;

    const inst = echarts.init(ref.current);
    chart.instance = inst;
    inst.setOption(option);

    const ro = new ResizeObserver(() => {
      inst.resize();
    });
    ro.observe(ref.current);

    return () => {
      ro.disconnect();
      inst.dispose();
      chart.instance = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    chart.instance?.setOption(option, { notMerge: true });
  }, [option, chart]);

  return <div ref={ref} style={{ width: "100%", height }} />;
}