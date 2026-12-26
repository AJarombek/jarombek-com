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
import { statisticsYears } from './statisticsYears';

/**
 * @param {{name: string, lines: number[]}[]} languages
 * @return {Object[]} The lines written in each language, for each year.
 */
const toChartData = (languages) =>
  statisticsYears().map((year, index) => {
    const yearData = { year };

    languages.forEach(({ name, lines }) => {
      // The chart's scale starts at one
      yearData[name] = lines[index] === 0 ? 1 : lines[index];
    });

    return yearData;
  });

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

  const chartData = useMemo(() => toChartData(stats), [stats]);

  const topFiveData = useMemo(() => {
    const totalLines = ({ lines }) => lines.reduce((total, yearLines) => total + (yearLines ?? 0), 0);
    return toChartData([...stats].sort((a, b) => totalLines(b) - totalLines(a)).slice(0, 5));
  }, [stats]);

  return (
    <WebsiteTemplate>
      <div id="jarbek-statistics">
        <StatisticsGraph
          data={stats}
          chartData={chartData}
          lastUpdated={lastUpdated}
          title="Programming Language Lines Written"
        />
        <StatisticsTable data={stats} />
        <StatisticsRankGraph data={stats} />
        <StatisticsRankTable data={stats} />
        <StatisticsGraph
          data={stats}
          chartData={topFiveData}
          lastUpdated={lastUpdated}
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
