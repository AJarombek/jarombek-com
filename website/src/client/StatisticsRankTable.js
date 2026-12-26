/**
 * StatisticsRankTable functional component.
 * @author Andrew Jarombek
 * @since 9/26/2021
 */

import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import Table from './Table';
import { statisticsYears, yearColumns } from './statisticsYears';

/**
 * @param {{name: string, rank: number[]}[]} data
 * @return {JSX.Element}
 * @constructor
 */
const StatisticsRankTable = ({ data = [] }) => {
  const columns = useMemo(
    () => [
      {
        Header: 'Language',
        accessor: 'language',
      },
      ...yearColumns(),
      {
        Header: 'Average Rank',
        accessor: 'averageRank',
      },
    ],
    [],
  );

  const finalData = useMemo(() => {
    return data
      .map((value) => {
        const yearData = {
          language: value.name,
          averageRank: (
            value.rank.reduce((total, rank) => total + (rank ?? 0), 0) /
            value.rank.reduce((total, rank) => total + (rank != null ? 1 : 0), 0)
          ).toFixed(1),
        };

        statisticsYears().forEach((year, index) => {
          yearData[year] = value.rank[index];
        });

        return yearData;
      })
      .sort((a, b) => a.averageRank - b.averageRank);
  }, [data]);

  return <Table data={finalData} columns={columns} />;
};

StatisticsRankTable.propTypes = {
  data: PropTypes.array,
};

export default StatisticsRankTable;
