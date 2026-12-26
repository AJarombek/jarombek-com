/**
 * StatisticsTable functional component.
 * @author Andrew Jarombek
 * @since 9/14/2019
 */

import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import Table from './Table';
import { statisticsYears, yearColumns } from './statisticsYears';

/**
 * @param {{name: string, lines: number[]}[]} data
 * @return {JSX.Element}
 * @constructor
 */
const StatisticsTable = ({ data = [] }) => {
  const columns = useMemo(
    () => [
      {
        Header: 'Language',
        accessor: 'language',
      },
      ...yearColumns(),
      {
        Header: 'Total',
        accessor: 'total',
      },
    ],
    [],
  );

  const finalData = useMemo(() => {
    return data
      .map((value) => {
        const yearData = {
          language: value.name,
          total: value.lines.reduce((total, yearLines) => total + (yearLines ?? 0), 0),
        };

        statisticsYears().forEach((year, index) => {
          yearData[year] = value.lines[index]?.toLocaleString();
        });

        return yearData;
      })
      .sort((a, b) => b.total - a.total)
      .map((value) => ({
        ...value,
        total: value.total.toLocaleString(),
      }));
  }, [data]);

  return <Table data={finalData} columns={columns} />;
};

StatisticsTable.propTypes = {
  data: PropTypes.array,
};

export default StatisticsTable;
