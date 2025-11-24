import React, { useEffect, useRef, useState } from 'react';
import { CandlestickSeries, createChart, CrosshairMode } from 'lightweight-charts';

import type { IChartApi, ISeriesApi, CandlestickData } from 'lightweight-charts';
import { VertLine } from 'src/libs/lightweight-charts/plugins/vertical-line';

import { apiGetCandles } from 'src/features/astro-helper/astro-helper.api';
import { EPlanet } from 'src/interfaces/planet.enum';

const planetColorMapper = new Map([
  [EPlanet.JUPITER, '#FC730A'],
  [EPlanet.KETU, '#1b1b1bff'],
  [EPlanet.MARS, '#FA0710'],
  [EPlanet.MERCURY, '#01ab01ff'],
  [EPlanet.MOON, '#00B8EB'],
  [EPlanet.RAHU, '#5c5c5cff'],
  [EPlanet.SATURN, '#043CD4'],
  [EPlanet.SUN, '#fffb00ff'],
  [EPlanet.VENUS, '#F700F7'],
]);

interface CandleChartProps {
  periods: {
    date: string;
    planet: EPlanet;
    width: number; 
    text?: string;
  }[];
}

export const TradingChartComponent: React.FC<CandleChartProps> = ({ periods }) => {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const primitivesRef = useRef<VertLine[]>([]);

  const [candles, setCandles] = useState<{
    time: string;
    open: number;
    close: number;
    low: number;
    high: number;
  }[]>([]);

  const [lines, setLines] = useState<{
    time: string;
    color: string;
    width: number;
    text?: string;
  }[]>([]);

  const fetchCandles = async () => {
    const response = await apiGetCandles({
      symbol: 'BTCUSDT',
    });

    setCandles(response.map((e) => {
      const [open, close, low, high] = e.data;
      const formatted = new Date(e.opened_at).toISOString().split('T')[0];

      return {
        time: formatted,
        open: Number(open),
        close: Number(close),
        low: Number(low),
        high: Number(high),
      }
    }));
  };

  useEffect(() => {
    setLines(periods.map((period) => ({
      time: period.date,
      width: period.width,
      color: planetColorMapper.get(period.planet)!,
      text: period.text,
    })))
  }, [periods]);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    fetchCandles();

    const chart = createChart(chartContainerRef.current, {
      width: 996,
      height: 500,
      crosshair: {
        mode: CrosshairMode.Normal,
      },
      
      timeScale: {
        timeVisible: false,
        secondsVisible: false,
      },
      
      layout: {
        attributionLogo: false,
      },
    });

    chartRef.current = chart;

    seriesRef.current = chart.addSeries(CandlestickSeries, {
      upColor: 'blue',           // цвет свечи long
      borderUpColor: 'blue',
      wickUpColor: 'black',
      downColor: 'transparent',  // цвет свечи short (прозрачная)
      borderDownColor: 'blue',
      wickDownColor: 'black',
    });

    return () => {
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (seriesRef.current) {
      seriesRef.current.setData(candles);
    }
  }, [candles]);

  useEffect(() => {
    if (chartRef.current && seriesRef.current) {
      primitivesRef.current.forEach(p => seriesRef.current!.detachPrimitive(p));
      primitivesRef.current = [];

      lines.forEach((line) => {
        console.log(line);
        const vertLine = new VertLine(
          chartRef.current!,
          seriesRef.current!,
          line.time,
          {
              color: line.color,
              width: line.width,
              labelText: line.text,
              labelTextColor: 'black',
              labelBackgroundColor: 'orange',
              showLabel: line.text ? true : false,
            },
        );

        seriesRef.current!.attachPrimitive(vertLine);
        primitivesRef.current.push(vertLine);
      });

      seriesRef.current.setData(candles);
    }
  }, [lines])

  return <div ref={chartContainerRef} />;
};
