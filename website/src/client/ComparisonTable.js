/**
 * ComparisonTable Component
 * @author Andrew Jarombek
 * @since 7/11/2018
 */

import React from 'react';
import PropTypes from 'prop-types';

/**
 * @param {string} title
 * @param {JSX.Element} children
 * @param {string} primaryColor
 * @param {string} secondaryColor
 * @return {JSX.Element}
 * @constructor
 */
const ComparisonTable = ({ title, children, primaryColor = 'default', secondaryColor = 'default' }) => (
  <div className="jarombek-comparison-table">
    <div className={`jarombek-ct-header-color-${primaryColor}`}>
      <p className="jarombek-ct-title">{title}</p>
      <div
        className={`jarombek-ct-body
                jarombek-ct-primary-color-${primaryColor}
                jarombek-ct-secondary-color-${secondaryColor}`}
      >
        {children}
      </div>
    </div>
  </div>
);

ComparisonTable.propTypes = {
  children: PropTypes.any,
  title: PropTypes.string.isRequired,
  primaryColor: PropTypes.string,
  secondaryColor: PropTypes.string,
};

export default ComparisonTable;
