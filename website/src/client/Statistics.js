/**
 * Statistics stateful component.
 * @author Andrew Jarombek
 * @since 9/14/2019
 */

import React, { useState, useEffect, useMemo } from 'react';
import WebsiteTemplate from './WebsiteTemplate';
import StatisticsGraph from './StatisticsGraph';
import StatisticsTable from './StatisticsTable';
import StatisticsRankGraph from './StatisticsRankGraph';
import StatisticsRankTable from './StatisticsRankTable';
import { LINES_WRITTEN_TICKS, linesWrittenScale } from './linesWrittenScale';

/**
 * @return {JSX.Element}
 * @constructor
 */
const Statistics = () => {
  const [stats, setStats] = useState([]);
  const [lastUpdated, setLastUpdated] = useState();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fetchStatistics = async () => {
    const response = await fetch('/data/stats.json');
    const { languages, updated } = await response.json();
    setStats(languages);
    setLastUpdated(updated);
  };

  useEffect(() => {
    fetchStatistics();
  }, []);

  const chartData = useMemo(() => {
    const arrayLength = new Date().getFullYear() - 2013;
    return [...Array(arrayLength).keys()].map((value, index) => {
      const yearData = {
        year: value + 2014,
      };

      stats?.forEach((item) => {
        const v = item.lines[index];
        yearData[item.name] = v === 0 ? 1 : v;
      });

      return yearData;
    });
  }, [stats]);

  const topFiveData = useMemo(() => {
    const arrayLength = new Date().getFullYear() - 2013;
    const totalLines = ({ lines }) => lines.reduce((total, yearLines) => total + (yearLines ?? 0), 0);
    const topFive = [...stats].sort((a, b) => totalLines(b) - totalLines(a)).slice(0, 5);
    const languages = new Set(topFive.map(({ name }) => name));
    return [...Array(arrayLength).keys()].map((value, index) => {
      const yearData = {
        year: value + 2014,
      };

      stats?.forEach((item) => {
        const v = item.lines[index];
        // The chart's scale starts at one
        if (languages.has(item.name)) yearData[item.name] = v === 0 ? 1 : v;
      });

      return yearData;
    });
  }, [stats]);

  return (
    <WebsiteTemplate>
      <div id="jarbek-statistics">
        <StatisticsGraph
          data={stats}
          chartData={chartData}
          lastUpdated={lastUpdated}
          scale={linesWrittenScale}
          ticks={LINES_WRITTEN_TICKS}
          start={1}
          end={100_000}
          title="Programming Language Lines Written"
        />
        <StatisticsTable data={stats} />
        <StatisticsRankGraph data={stats} />
        <StatisticsRankTable data={stats} />
        <StatisticsGraph
          data={stats}
          chartData={topFiveData}
          lastUpdated={lastUpdated}
          scale={linesWrittenScale}
          ticks={LINES_WRITTEN_TICKS}
          start={1}
          end={100_000}
          title="Top Five Languages"
          legend={false}
          filterLabels={false}
          boldLabels={true}
        />
      </div>
    </WebsiteTemplate>
  );
};

export default Statistics;
